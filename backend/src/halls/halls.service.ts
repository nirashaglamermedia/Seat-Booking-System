
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Hall } from '../entities/halls.entity';
import { Repository, DataSource } from 'typeorm';
import { Seat } from '../entities/seats.entity';

@Injectable()
export class HallsService {
  constructor(
    @InjectRepository(Hall)
    private hallRepository: Repository<Hall>,

    private dataSource: DataSource,
  ) {}

  async findAllHalls() {
    return this.hallRepository.find();
  }

  async findOneHall(hall_id: number) {
    return this.hallRepository.findOneBy({ hall_id });
  }


  async createHall(
    data: Partial<Hall> & { seat_price: number },
  ) {
    const {
      hall_name,
      total_rows,
      seats_per_row,
      seat_price,
    } = data;

    if (!hall_name?.trim()) {
      throw new BadRequestException('Hall name is required.');
    }

    if (
      !Number.isInteger(Number(total_rows)) ||
      Number(total_rows) < 1 ||
      Number(total_rows) > 26
    ) {
      throw new BadRequestException(
        'Total rows must be between 1 and 26.',
      );
    }

    if (
      !Number.isInteger(Number(seats_per_row)) ||
      Number(seats_per_row) < 1
    ) {
      throw new BadRequestException(
        'Seats per row must be greater than zero.',
      );
    }

    if (
      seat_price === undefined ||
      !Number.isFinite(Number(seat_price)) ||
      Number(seat_price) <= 0
    ) {
      throw new BadRequestException(
        'Seat price must be greater than zero.',
      );
    }

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Create Hall
      const hall = queryRunner.manager.create(Hall, {
        hall_name: hall_name.trim(),
        total_rows: Number(total_rows),
        seats_per_row: Number(seats_per_row),
        status: 'Active',
      });

      const savedHall = await queryRunner.manager.save(Hall, hall);

      // 2. Generate seats
      const seatRecords: Seat[] = [];

      for (let row = 0; row < Number(total_rows); row++) {
        const rowName = String.fromCharCode(65 + row);

        for (
          let seatNumber = 1;
          seatNumber <= Number(seats_per_row);
          seatNumber++
        ) {
          const seat = queryRunner.manager.create(Seat, {
            hall_id: savedHall.hall_id,
            row_name: rowName,
            seat_number: seatNumber,
            price: Number(seat_price).toFixed(2),
          });

          seatRecords.push(seat);
        }
      }

      // 3. Save all generated seats
      await queryRunner.manager.save(Seat, seatRecords);

      // 4. Commit transaction
      await queryRunner.commitTransaction();

      return {
        message: 'Hall and seats created successfully.',
        hall: savedHall,
        total_seats: seatRecords.length,
      };

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;

    } finally {
      await queryRunner.release();
    }
  }


  async removeHall(hall_id: number) {
    const hall = await this.hallRepository.findOneBy({ hall_id });

    if (!hall) {
      throw new NotFoundException('Hall not found.');
    }

    // Check whether the hall has active bookings
    const result = await this.dataSource.query(
      `
      SELECT EXISTS (
        SELECT 1
        FROM showtimes st
        INNER JOIN bookings b
          ON b.showtime_id = st.showtime_id
        INNER JOIN booking_seats bs
          ON bs.booking_id = b.booking_id
        WHERE st.hall_id = $1
          AND b.status = 'Confirmed'
          AND bs.status = 'Booked'
      ) AS has_active_bookings
      `,
      [hall_id],
    );

    if (result[0].has_active_bookings) {
      throw new BadRequestException(
        'Cannot deactivate this Hall because it has active bookings. Please cancel or complete the bookings first.',
      );
    }

    // Deactivate hall without deleting it
    hall.status = 'Inactive';

    return await this.hallRepository.save(hall);
  }
}
