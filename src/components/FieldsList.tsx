import React from 'react';
import { FormField } from '../types';
import '../styles/FieldsList.css';

interface FieldsListProps {
  fields: FormField[];
  selectedField: FormField | null;
  onSelectField: (field: FormField) => void;
  onDeleteField: (fieldId: string) => void;
  onMoveField: (fieldId: string, direction: 'up' | 'down') => void;
}

const FieldsList: React.FC<FieldsListProps> = ({
  fields,
  selectedField,
  onSelectField,
  onDeleteField,
  onMoveField
}) => {
  const getFieldIcon = (type: string) => {
    const icons = {
      text: '📝',
      email: '📧',
      number: '🔢',
      textarea: '📄',
      select: '📋',
      radio: '⚪',
      checkbox: '☑️',
      date: '📅',
      phone: '📞'
    };
    return icons[type as keyof typeof icons] || '❓';
  };

  if (fields.length === 0) {
    return (
      <div className="fields-list empty">
        <div className="empty-state">
          <h3>Aucun champ</h3>
          <p>Commencez par ajouter des champs à votre formulaire.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fields-list">
      <h3>Champs du formulaire ({fields.length})</h3>
      <div className="fields-list-container">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className={`field-item ${selectedField?.id === field.id ? 'selected' : ''}`}
            onClick={() => onSelectField(field)}
          >
            <div className="field-item-content">
              <div className="field-info">
                <span className="field-icon">{getFieldIcon(field.type)}</span>
                <div className="field-details">
                  <div className="field-question">
                    {field.question}
                    {field.required && <span className="required-indicator">*</span>}
                  </div>
                  <div className="field-type">{field.type}</div>
                </div>
              </div>

              <div className="field-actions">
                <button
                  className="action-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveField(field.id, 'up');
                  }}
                  disabled={index === 0}
                  title="Déplacer vers le haut"
                >
                  ↑
                </button>
                <button
                  className="action-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveField(field.id, 'down');
                  }}
                  disabled={index === fields.length - 1}
                  title="Déplacer vers le bas"
                >
                  ↓
                </button>
                <button
                  className="action-btn delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce champ ?')) {
                      onDeleteField(field.id);
                    }
                  }}
                  title="Supprimer"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FieldsList;