class CreateScaleItems < ActiveRecord::Migration[8.1]
  def change
    create_table :scale_items do |t|
      t.references :scale, null: false, foreign_key: true
      t.text :question_text, null: false
      t.string :item_type, null: false
      t.jsonb :options, default: {}
      t.integer :order_position, null: false

      t.timestamps
    end
  end
end
