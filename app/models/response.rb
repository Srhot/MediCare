class Response < ApplicationRecord
  # Associations
  belongs_to :survey

  # Validations
  validates :survey, presence: true
  validates :response_data, presence: true

  # Callbacks
  before_update :set_completed_at, if: :completed_changed?

  # Scopes
  scope :completed, -> { where(completed: true) }
  scope :incomplete, -> { where(completed: false) }

  private

  def set_completed_at
    self.completed_at = Time.current if completed?
  end
end
