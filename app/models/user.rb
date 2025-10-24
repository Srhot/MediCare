class User < ApplicationRecord
  # Associations
  has_many :scales, dependent: :destroy
  has_many :surveys, dependent: :destroy

  # Validations
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :name, presence: true
  validates :role, presence: true, inclusion: { in: %w[researcher doctor admin] }

  # Set default role
  before_validation :set_default_role, on: :create

  private

  def set_default_role
    self.role ||= 'researcher'
  end
end
