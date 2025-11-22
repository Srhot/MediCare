class Appointment < ApplicationRecord
  belongs_to :doctor, class_name: "User"
  belongs_to :patient, class_name: "User"

  validates :start_time, presence: true
  validates :end_time, presence: true
  validates :status, presence: true, inclusion: { in: %w[pending confirmed cancelled completed] }
  validate :end_time_after_start_time
  validate :doctor_availability

  scope :upcoming, -> { where("start_time > ?", Time.current) }
  scope :for_doctor, ->(doctor_id) { where(doctor_id: doctor_id) }

  private

  def end_time_after_start_time
    return if end_time.blank? || start_time.blank?

    if end_time < start_time
      errors.add(:end_time, "must be after the start time")
    end
  end

  def doctor_availability
    return if doctor_id.blank? || start_time.blank? || end_time.blank?

    overlapping_appointments = Appointment.where(doctor_id: doctor_id)
                                          .where.not(id: id)
                                          .where("start_time < ? AND end_time > ?", end_time, start_time)

    if overlapping_appointments.exists?
      errors.add(:base, "Doctor is not available at this time")
    end
  end
end
