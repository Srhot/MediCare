class Survey < ApplicationRecord
  # Associations
  belongs_to :scale
  belongs_to :user
  has_many :responses, dependent: :destroy

  # Validations
  validates :title, presence: true
  validates :scale, presence: true
  validates :user, presence: true
  validates :status, inclusion: { in: %w[draft active closed] }

  # Scopes
  scope :active, -> { where(status: 'active') }
  scope :draft, -> { where(status: 'draft') }
  scope :closed, -> { where(status: 'closed') }

  # Methods
  def activate!
    update(status: 'active')
  end

  def close!
    update(status: 'closed')
  end
end
