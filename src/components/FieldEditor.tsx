import React from 'react';
import { FormField, FormFieldType } from '../types';
import '../styles/FieldEditor.css';

interface FieldEditorProps {
  field: FormField;
  onUpdate: (fieldId: string, updates: Partial<FormField>) => void;
}

const FieldEditor: React.FC<FieldEditorProps> = ({ field, onUpdate }) => {
  const fieldTypeLabels: Record<FormFieldType, string> = {
    text: 'Texte',
    email: 'Email',
    number: 'Nombre',
    textarea: 'Texte long',
    select: 'Liste déroulante',
    radio: 'Choix unique',
    checkbox: 'Cases à cocher',
    date: 'Date',
    phone: 'Téléphone'
  };

  const hasOptions = ['select', 'radio', 'checkbox'].includes(field.type);
  const hasPlaceholder = ['text', 'email', 'number', 'textarea', 'phone'].includes(field.type);

  const handleOptionChange = (index: number, value: string) => {
    if (!field.options) return;
    const newOptions = [...field.options];
    newOptions[index] = value;
    onUpdate(field.id, { options: newOptions });
  };

  const addOption = () => {
    const newOptions = [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`];
    onUpdate(field.id, { options: newOptions });
  };

  const removeOption = (index: number) => {
    if (!field.options || field.options.length <= 1) return;
    const newOptions = field.options.filter((_, i) => i !== index);
    onUpdate(field.id, { options: newOptions });
  };

  return (
    <div className="field-editor">
      <div className="field-editor-header">
        <h3>Édition du champ</h3>
        <span className="field-type-badge">{fieldTypeLabels[field.type]}</span>
      </div>

      <div className="field-editor-content">
        <div className="form-group">
          <label>Question *</label>
          <input
            type="text"
            value={field.question}
            onChange={(e) => onUpdate(field.id, { question: e.target.value })}
            placeholder="Saisissez votre question"
            className="form-input"
          />
        </div>

        {field.description !== undefined && (
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={field.description || ''}
              onChange={(e) => onUpdate(field.id, { description: e.target.value })}
              placeholder="Description ou aide pour cette question (optionnelle)"
              className="form-textarea"
              rows={2}
            />
          </div>
        )}

        {hasPlaceholder && (
          <div className="form-group">
            <label>Texte d'aide</label>
            <input
              type="text"
              value={field.placeholder || ''}
              onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })}
              placeholder="Texte affiché dans le champ vide"
              className="form-input"
            />
          </div>
        )}

        {hasOptions && (
          <div className="form-group">
            <label>Options</label>
            <div className="options-editor">
              {field.options?.map((option, index) => (
                <div key={index} className="option-item">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="option-input"
                    placeholder={`Option ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="remove-option-btn"
                    disabled={!field.options || field.options.length <= 1}
                    title="Supprimer cette option"
                  >
                    ✕
                  </button>
                </div>
              )) || []}
              <button
                type="button"
                onClick={addOption}
                className="add-option-btn"
              >
                + Ajouter une option
              </button>
            </div>
          </div>
        )}

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={field.required}
              onChange={(e) => onUpdate(field.id, { required: e.target.checked })}
            />
            <span>Champ obligatoire</span>
          </label>
        </div>
      </div>

      <div className="field-preview">
        <h4>Aperçu du champ</h4>
        <div className="preview-container">
          <div className="preview-question">
            {field.question}
            {field.required && <span className="required-indicator">*</span>}
          </div>
          {field.description && (
            <div className="preview-description">{field.description}</div>
          )}

          <div className="preview-field">
            {field.type === 'text' && (
              <input type="text" placeholder={field.placeholder} disabled />
            )}
            {field.type === 'email' && (
              <input type="email" placeholder={field.placeholder} disabled />
            )}
            {field.type === 'number' && (
              <input type="number" placeholder={field.placeholder} disabled />
            )}
            {field.type === 'phone' && (
              <input type="tel" placeholder={field.placeholder} disabled />
            )}
            {field.type === 'date' && (
              <input type="date" disabled />
            )}
            {field.type === 'textarea' && (
              <textarea placeholder={field.placeholder} disabled />
            )}
            {field.type === 'select' && (
              <select disabled>
                <option>Choisissez une option...</option>
                {field.options?.map((option, index) => (
                  <option key={index}>{option}</option>
                ))}
              </select>
            )}
            {field.type === 'radio' && (
              <div className="radio-group">
                {field.options?.map((option, index) => (
                  <label key={index} className="radio-option">
                    <input type="radio" name={field.id} disabled />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}
            {field.type === 'checkbox' && (
              <div className="checkbox-group">
                {field.options?.map((option, index) => (
                  <label key={index} className="checkbox-option">
                    <input type="checkbox" disabled />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldEditor;