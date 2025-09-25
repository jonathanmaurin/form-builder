import React, { useState } from 'react';
import { Form, FormField, FormResponse } from '../types';
import '../styles/FormPreview.css';

interface FormPreviewProps {
  form: Form;
  onSubmit?: (response: FormResponse) => void;
}

const FormPreview: React.FC<FormPreviewProps> = ({ form, onSubmit }) => {
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (fieldId: string, value: any) => {
    setResponses(prev => ({
      ...prev,
      [fieldId]: value
    }));

    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (fieldId: string, option: string, checked: boolean) => {
    const currentValues = responses[fieldId] || [];
    let newValues;

    if (checked) {
      newValues = [...currentValues, option];
    } else {
      newValues = currentValues.filter((v: string) => v !== option);
    }

    handleFieldChange(fieldId, newValues);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    form.fields.forEach(field => {
      if (field.required) {
        const value = responses[field.id];

        if (!value ||
            (typeof value === 'string' && value.trim() === '') ||
            (Array.isArray(value) && value.length === 0)) {
          newErrors[field.id] = 'Ce champ est obligatoire';
        }
      }

      // Email validation
      if (field.type === 'email' && responses[field.id]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(responses[field.id])) {
          newErrors[field.id] = 'Veuillez saisir un email valide';
        }
      }

      // Phone validation
      if (field.type === 'phone' && responses[field.id]) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(responses[field.id])) {
          newErrors[field.id] = 'Veuillez saisir un numéro de téléphone valide';
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const response: FormResponse = {
        id: Date.now().toString(),
        formId: form.id,
        responses,
        submittedAt: new Date()
      };

      setIsSubmitted(true);
      onSubmit?.(response);
    }
  };

  const renderField = (field: FormField) => {
    const value = responses[field.id] || '';
    const error = errors[field.id];

    return (
      <div key={field.id} className={`form-field ${error ? 'has-error' : ''}`}>
        <label className="field-label">
          {field.question}
          {field.required && <span className="required">*</span>}
        </label>

        {field.description && (
          <div className="field-description">{field.description}</div>
        )}

        <div className="field-input">
          {field.type === 'text' && (
            <input
              type="text"
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="input"
            />
          )}

          {field.type === 'email' && (
            <input
              type="email"
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="input"
            />
          )}

          {field.type === 'number' && (
            <input
              type="number"
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="input"
            />
          )}

          {field.type === 'phone' && (
            <input
              type="tel"
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="input"
            />
          )}

          {field.type === 'date' && (
            <input
              type="date"
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className="input"
            />
          )}

          {field.type === 'textarea' && (
            <textarea
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="textarea"
              rows={4}
            />
          )}

          {field.type === 'select' && (
            <select
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className="select"
            >
              <option value="">Choisissez une option...</option>
              {field.options?.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          )}

          {field.type === 'radio' && (
            <div className="radio-group">
              {field.options?.map((option, index) => (
                <label key={index} className="radio-label">
                  <input
                    type="radio"
                    name={field.id}
                    value={option}
                    checked={value === option}
                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}

          {field.type === 'checkbox' && (
            <div className="checkbox-group">
              {field.options?.map((option, index) => (
                <label key={index} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={(value || []).includes(option)}
                    onChange={(e) => handleCheckboxChange(field.id, option, e.target.checked)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {error && <div className="field-error">{error}</div>}
      </div>
    );
  };

  if (isSubmitted) {
    return (
      <div className="form-preview submitted">
        <div className="success-message">
          <h2>✅ Formulaire soumis avec succès !</h2>
          <p>Merci pour votre réponse. Vos données ont été enregistrées.</p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setResponses({});
              setErrors({});
            }}
            className="btn btn-primary"
          >
            Remplir à nouveau
          </button>
        </div>
      </div>
    );
  }

  if (form.fields.length === 0) {
    return (
      <div className="form-preview empty">
        <div className="empty-state">
          <h3>Formulaire vide</h3>
          <p>Ajoutez des champs pour voir l'aperçu du formulaire.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-preview">
      <div className="form-header">
        <h1 className="form-title">{form.title}</h1>
        {form.description && (
          <p className="form-description">{form.description}</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="preview-form">
        {form.fields.map(renderField)}

        <div className="form-submit">
          <button type="submit" className="btn btn-primary btn-large">
            Envoyer le formulaire
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormPreview;