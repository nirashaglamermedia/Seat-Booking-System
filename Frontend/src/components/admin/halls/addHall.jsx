
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAddHallMutation } from '../../../features/hallapi';

function AddHall() {
  const navigate = useNavigate();

  const [addHall, { isLoading }] = useAddHallMutation();

  const [formData, setFormData] = useState({
    hall_name: '',
    total_rows: '',
    seats_per_row: '',
    seat_price: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    if (
      !formData.hall_name.trim() ||
      !formData.total_rows ||
      !formData.seats_per_row ||
      !formData.seat_price
    ) {
      setErrorMessage('Please fill all fields.');
      return;
    }

    const rows = Number(formData.total_rows);
    const seatsPerRow = Number(formData.seats_per_row);
    const price = Number(formData.seat_price);

    if (!Number.isInteger(rows) || rows < 1 || rows > 26) {
      setErrorMessage('Total rows must be between 1 and 26 (A-Z).');
      return;
    }

    if (!Number.isInteger(seatsPerRow) || seatsPerRow <= 0) {
      setErrorMessage('Seats per row must be a positive whole number.');
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setErrorMessage('Seat price must be greater than zero.');
      return;
    }

    try {
      await addHall({
        hall_name: formData.hall_name.trim(),
        total_rows: rows,
        seats_per_row: seatsPerRow,
        seat_price: price,
      }).unwrap();

      setSuccessMessage('Hall and seats added successfully!');

      setTimeout(() => {
        navigate('/movie-hall');
      }, 1000);

    } catch (error) {
      console.error('Add Hall Error:', error);

      const message = error?.data?.message;

      setErrorMessage(
        Array.isArray(message)
          ? message.join(', ')
          : message || 'Failed to add hall.'
      );
    }
  };

  const totalSeats =
    Number(formData.total_rows || 0) *
    Number(formData.seats_per_row || 0);

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">

          <div className="card shadow-sm border-0">

            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0 fw-bold">Add New Hall</h4>
            </div>

            <div className="card-body p-4">

              {errorMessage && (
                <div className="alert alert-danger">
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="alert alert-success">
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Hall Name
                  </label>

                  <input
                    type="text"
                    name="hall_name"
                    className="form-control"
                    placeholder="Enter hall name"
                    value={formData.hall_name}
                    onChange={handleChange}
                    maxLength={100}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Total Rows
                  </label>

                  <input
                    type="number"
                    name="total_rows"
                    className="form-control"
                    placeholder="Enter total rows"
                    min="1"
                    max="26"
                    step="1"
                    value={formData.total_rows}
                    onChange={handleChange}
                  />

                  <small className="text-muted">
                    Maximum 26 rows (A-Z).
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Seats Per Row
                  </label>

                  <input
                    type="number"
                    name="seats_per_row"
                    className="form-control"
                    placeholder="Enter seats per row"
                    min="1"
                    step="1"
                    value={formData.seats_per_row}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Seat Price (Rs.)
                  </label>

                  <input
                    type="number"
                    name="seat_price"
                    className="form-control"
                    placeholder="Enter price per seat"
                    min="0.01"
                    step="0.01"
                    value={formData.seat_price}
                    onChange={handleChange}
                  />
                </div>

                <div className="alert alert-info">
                  <div className="d-flex justify-content-between">
                    <span>Automatically Generated Seats</span>
                    <strong>{totalSeats}</strong>
                  </div>

                  <div className="d-flex justify-content-between mt-2">
                    <span>Price Per Seat</span>
                    <strong>
                      Rs. {Number(formData.seat_price || 0).toLocaleString()}
                    </strong>
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2">

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate('/movie-hall')}
                    disabled={isLoading}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving...' : 'Add Hall'}
                  </button>

                </div>

              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddHall;
