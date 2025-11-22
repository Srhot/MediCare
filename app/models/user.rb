class User < ApplicationRecord
  has_secure_password

  # Associations
  has_many :scales, dependent: :destroy
  has_many :surveys, dependent: :destroy

  # Validations
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :name, presence: true
  validates :role, presence: true, inclusion: { in: %w[researcher doctor admin patient] }
  validates :password, length: { minimum: 6 }, if: -> { new_record? || !password.nil? }

  # Set default role
  before_validation :set_default_role, on: :create

  private

  def set_default_role
    self.role ||= "researcher"
  end
end
