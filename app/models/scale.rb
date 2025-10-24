class Scale < ApplicationRecord
  # Associations
  belongs_to :user
  has_many :scale_items, dependent: :destroy
  has_many :surveys, dependent: :destroy

  # Validations
  validates :title, presence: true, length: { minimum: 5 }
  validates :description, presence: true
  validates :category, presence: true
  validates :user, presence: true

  # Scopes
  scope :published, -> { where(published: true) }
  scope :unpublished, -> { where(published: false) }
  scope :by_category, ->(category) { where(category: category) }
end
