class MedicalRecord < ApplicationRecord
  belongs_to :patient, class_name: 'User', foreign_key: 'patient_id'
  belongs_to :doctor, class_name: 'User', foreign_key: 'doctor_id'
  belongs_to :appointment

  validates :diagnosis, presence: true
  validates :symptoms, presence: true
  validates :treatment, presence: true
  validates :notes, presence: true
end
