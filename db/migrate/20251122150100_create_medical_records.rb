class CreateMedicalRecords < ActiveRecord::Migration[7.0]
  def change
    create_table :medical_records do |t|
      t.references :patient, null: false, foreign_key: { to_table: :users }
      t.references :doctor, null: false, foreign_key: { to_table: :users }
      t.references :appointment, null: false, foreign_key: true
      t.text :diagnosis
      t.text :symptoms
      t.text :treatment
      t.text :notes

      t.timestamps
    end
  end
end
