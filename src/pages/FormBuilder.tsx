import React, { useState } from 'react';
import { Form, FormField, FormFieldType } from '../types';
import FormPreview from '../components/FormPreview';
import FieldEditor from '../components/FieldEditor';
import FieldsList from '../components/FieldsList';
import '../styles/FormBuilder.css';

const FormBuilder: React.FC = () => {
  const [form, setForm] = useState<Form>({
    id: '1',
    title: 'Nouveau formulaire',
    description: '',
    fields: [],
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const addField = (type: FormFieldType) => {
    const newField: FormField = {
      id: Date.now().toString(),
      type,
      question: `Nouvelle question ${type}`,
      required: false,
      placeholder: type === 'text' || type === 'email' ? 'Tapez votre réponse...' : undefined,
      options: type === 'select' || type === 'radio' || type === 'checkbox' ? ['Option 1', 'Option 2'] : undefined
    };

    setForm(prev => ({
      ...prev,
      fields: [...prev.fields, newField],
      updatedAt: new Date()
    }));

    setSelectedField(newField);
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field =>
        field.id === fieldId ? { ...field, ...updates } : field
      ),
      updatedAt: new Date()
    }));

    if (selectedField && selectedField.id === fieldId) {
      setSelectedField(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteField = (fieldId: string) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId),
      updatedAt: new Date()
    }));

    if (selectedField && selectedField.id === fieldId) {
      setSelectedField(null);
    }
  };

  const moveField = (fieldId: string, direction: 'up' | 'down') => {
    setForm(prev => {
      const fields = [...prev.fields];
      const index = fields.findIndex(f => f.id === fieldId);

      if (index === -1) return prev;

      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= fields.length) return prev;

      [fields[index], fields[newIndex]] = [fields[newIndex], fields[index]];

      return {
        ...prev,
        fields,
        updatedAt: new Date()
      };
    });
  };

  if (isPreviewMode) {
    return (
      <div className="form-builder">
        <div className="form-builder-header">
          <h1>Aperçu du formulaire</h1>
          <button
            className="btn btn-secondary"
            onClick={() => setIsPreviewMode(false)}
          >
            ← Retour à l'éditeur
          </button>
        </div>
        <FormPreview form={form} />
      </div>
    );
  }

  return (
    <div className="form-builder">
      <div className="form-builder-header">
        <div className="form-title-section">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
            className="form-title-input"
            placeholder="Titre du formulaire"
          />
          <textarea
            value={form.description || ''}
            onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
            className="form-description-input"
            placeholder="Description du formulaire (optionnelle)"
            rows={2}
          />
        </div>
        <div className="header-actions">
          <button
            className="btn btn-secondary"
            onClick={() => setIsPreviewMode(true)}
          >
            👁 Aperçu
          </button>
          <button className="btn btn-primary">
            💾 Sauvegarder
          </button>
        </div>
      </div>

      <div className="form-builder-content">
        <div className="fields-panel">
          <FieldsList
            fields={form.fields}
            selectedField={selectedField}
            onSelectField={setSelectedField}
            onDeleteField={deleteField}
            onMoveField={moveField}
          />

          <div className="add-field-section">
            <h3>Ajouter un champ</h3>
            <div className="field-types-grid">
              <button onClick={() => addField('text')} className="field-type-btn">
                📝 Texte
              </button>
              <button onClick={() => addField('email')} className="field-type-btn">
                📧 Email
              </button>
              <button onClick={() => addField('number')} className="field-type-btn">
                🔢 Nombre
              </button>
              <button onClick={() => addField('textarea')} className="field-type-btn">
                📄 Texte long
              </button>
              <button onClick={() => addField('select')} className="field-type-btn">
                📋 Liste déroulante
              </button>
              <button onClick={() => addField('radio')} className="field-type-btn">
                ⚪ Choix unique
              </button>
              <button onClick={() => addField('checkbox')} className="field-type-btn">
                ☑️ Cases à cocher
              </button>
              <button onClick={() => addField('date')} className="field-type-btn">
                📅 Date
              </button>
              <button onClick={() => addField('phone')} className="field-type-btn">
                📞 Téléphone
              </button>
            </div>
          </div>
        </div>

        <div className="editor-panel">
          {selectedField ? (
            <FieldEditor
              field={selectedField}
              onUpdate={updateField}
            />
          ) : (
            <div className="no-field-selected">
              <h3>Aucun champ sélectionné</h3>
              <p>Sélectionnez un champ dans la liste de gauche pour le modifier, ou ajoutez un nouveau champ.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;