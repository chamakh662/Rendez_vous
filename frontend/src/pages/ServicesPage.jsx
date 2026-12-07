
import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  getServices,
  createService,
  updateService,
  deleteService,
} from "../services/serviceService";

import { extractMessage } from "../services/http";

import "../styles/services.css";

function ServicesPage({ user, goTo, onLogout }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    description: "",
    price: "",
    duration: "",
    is_active: true,
  };

  const [form, setForm] = useState(emptyForm);

  // Charger les services
  const loadServices = async () => {
    setLoading(true);
    setError("");

    const result = await getServices();

    if (result.ok) {
      setServices(Array.isArray(result.data) ? result.data : []);
    } else {
      setError(extractMessage(result.data, "Impossible de charger les services."));
    }

    setLoading(false);
  };

  useEffect(() => {
    loadServices();
  }, []);

  // Modifier les champs du formulaire
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  // Ajouter ou modifier un service
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const serviceData = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: form.price,
      duration: Number(form.duration),
      is_active: form.is_active,
    };

    if (
      !serviceData.name ||
      !serviceData.price ||
      !serviceData.duration ||
      Number(serviceData.price) < 0 ||
      serviceData.duration <= 0
    ) {
      setError("Veuillez vérifier les informations saisies.");
      return;
    }

    setSaving(true);

    const result = editingId
      ? await updateService(editingId, serviceData)
      : await createService(serviceData);

    if (result.ok) {
      setSuccess(
        editingId
          ? "Service modifié avec succès."
          : "Service ajouté avec succès."
      );

      resetForm();
      await loadServices();
    } else {
      setError(extractMessage(result.data, "Une erreur est survenue."));
    }

    setSaving(false);
  };

  // Préparer la modification
  const handleEdit = (service) => {
    setEditingId(service.id);
    setForm({
      name: service.name || "",
      description: service.description || "",
      price: service.price ?? "",
      duration: service.duration ?? "",
      is_active: service.is_active,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Supprimer un service
  const handleDelete = async (serviceId) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce service ?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const result = await deleteService(serviceId);

    if (result.ok) {
      setSuccess("Service supprimé avec succès.");

      if (editingId === serviceId) {
        resetForm();
      }

      await loadServices();
    } else {
      setError(extractMessage(result.data, "Impossible de supprimer le service."));
    }
  };

  return (
    <div className="services-page">
      <Navbar isLoggedIn onLogout={onLogout} />

      <main className="services-main">
        <div className="services-container">
          <div className="services-heading">
            <div>
              <span className="services-eyebrow">Espace professionnel</span>
              <h1>Gestion de mes services</h1>
              <p>
                Ajoutez et gérez les prestations proposées par votre entreprise.
              </p>
            </div>

            <button
              type="button"
              className="services-back-btn"
              onClick={() => goTo("espace")}
            >
              Retour au tableau de bord
            </button>
          </div>

          {error && (
            <div className="services-alert services-error">
              {error}
            </div>
          )}

          {success && (
            <div className="services-alert services-success">
              {success}
            </div>
          )}

          <section className="service-form-card">
            <h2>
              {editingId ? "Modifier le service" : "Ajouter un service"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="services-form-grid">
                <div className="services-field">
                  <label htmlFor="service-name">Nom du service *</label>
                  <input
                    id="service-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ex : Consultation"
                    maxLength={150}
                    required
                  />
                </div>

                <div className="services-field">
                  <label htmlFor="service-price">Prix (DT) *</label>
                  <input
                    id="service-price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Ex : 50.00"
                    required
                  />
                </div>

                <div className="services-field">
                  <label htmlFor="service-duration">Durée (minutes) *</label>
                  <input
                    id="service-duration"
                    name="duration"
                    type="number"
                    min="1"
                    step="1"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="Ex : 30"
                    required
                  />
                </div>

                <div className="services-field services-description">
                  <label htmlFor="service-description">Description</label>
                  <textarea
                    id="service-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Décrivez votre service..."
                    rows="4"
                  />
                </div>
              </div>

              <label className="services-checkbox">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={form.is_active}
                  onChange={handleChange}
                />
                Service actif
              </label>

              <div className="services-form-actions">
                <button
                  type="submit"
                  className="services-primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Enregistrement..."
                    : editingId
                      ? "Enregistrer les modifications"
                      : "Ajouter le service"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="services-cancel-btn"
                    onClick={resetForm}
                  >
                    Annuler
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="services-list-section">
            <div className="services-list-heading">
              <h2>Mes services</h2>
              <span>{services.length} service(s)</span>
            </div>

            {loading ? (
              <p className="services-empty">Chargement des services...</p>
            ) : services.length === 0 ? (
              <div className="services-empty">
                <span className="services-empty-icon">📋</span>
                <h3>Aucun service pour le moment</h3>
                <p>Ajoutez votre premier service avec le formulaire ci-dessus.</p>
              </div>
            ) : (
              <div className="services-grid">
                {services.map((service) => (
                  <article className="service-item-card" key={service.id}>
                    <div className="service-item-top">
                      <h3>{service.name}</h3>
                      <span
                        className={
                          service.is_active
                            ? "service-status active"
                            : "service-status inactive"
                        }
                      >
                        {service.is_active ? "Actif" : "Inactif"}
                      </span>
                    </div>

                    <p className="service-item-description">
                      {service.description || "Aucune description."}
                    </p>

                    <div className="service-item-details">
                      <span>
                        <strong>{service.price} DT</strong>
                      </span>
                      <span>{service.duration} min</span>
                    </div>

                    <div className="service-item-actions">
                      <button
                        type="button"
                        className="service-edit-btn"
                        onClick={() => handleEdit(service)}
                      >
                        Modifier
                      </button>

                      <button
                        type="button"
                        className="service-delete-btn"
                        onClick={() => handleDelete(service.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ServicesPage;
