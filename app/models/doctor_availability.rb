class DoctorAvailability < ApplicationRecord
  belongs_to :doctor, class_name: 'User'
  has_many :appointments, foreign_key: :doctor_id, dependent: :nullify

  validates :date, presence: true
  validates :start_time, presence: true
  validates :end_time, presence: true
  validates :available, inclusion: { in: [true, false] }
  validate :start_before_end

  private

  def start_before_end
    return if start_time.blank? || end_time.blank?
    errors.add(:start_time, 'must be before end time') if start_time >= end_time
  end
end
