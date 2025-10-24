class ScaleItem < ApplicationRecord
  # Associations
  belongs_to :scale

  # Validations
  validates :question_text, presence: true
  validates :item_type, presence: true, inclusion: { in: %w[likert yes_no multiple_choice open_ended] }
  validates :scale, presence: true
  validates :order_position, presence: true, numericality: { only_integer: true, greater_than: 0 }

  # Default scope to order by position
  default_scope { order(order_position: :asc) }
end
