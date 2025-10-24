class CreateScales < ActiveRecord::Migration[8.1]
  def change
    create_table :scales do |t|
      t.string :title, null: false
      t.text :description, null: false
      t.string :category, null: false
      t.references :user, null: false, foreign_key: true
      t.boolean :published, default: false, null: false
      t.string :version, default: '1.0'

      t.timestamps
    end

    add_index :scales, :title
  end
end
