import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertiesApi } from '../api/properties.js';
import { useToast } from '../context/ToastContext.jsx';
import InputField from '../components/ui/InputField.jsx';
import Button from '../components/ui/Button.jsx';
import { Spinner } from '../components/feedback/StateViews.jsx';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];
const LISTING_TYPES = ['Rent', 'Sale'];
const STATUSES = ['Active', 'Pending', 'Sold'];

const EMPTY = {
  title: '',
  description: '',
  price: '',
  listingType: 'Rent',
  propertyType: 'Apartment',
  city: '',
  country: '',
  bedrooms: '',
  bathrooms: '',
  area: '',
  status: 'Active',
  imagesText: '',
};

export default function PropertyForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { notify } = useToast();

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  // Load the existing listing once on mount when editing.
  useEffect(() => {
    if (!isEdit) return;
    let active = true;
    propertiesApi
      .get(id)
      .then(({ property }) => {
        if (!active) return;
        setForm({
          title: property.title,
          description: property.description,
          price: property.price,
          listingType: property.listingType,
          propertyType: property.propertyType,
          city: property.city,
          country: property.country,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          area: property.area,
          status: property.status,
          imagesText: (property.images || []).join('\n'),
        });
      })
      .catch((err) => notify(err.message || 'Could not load listing', 'error'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id, isEdit, notify]);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Title is required';
    if (!form.description.trim()) next.description = 'Description is required';
    if (form.price === '' || Number(form.price) < 0) next.price = 'Enter a valid price';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.country.trim()) next.country = 'Country is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const images = form.imagesText
      .split(/[\n,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      listingType: form.listingType,
      propertyType: form.propertyType,
      city: form.city.trim(),
      country: form.country.trim(),
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      area: Number(form.area) || 0,
      status: form.status,
      images,
    };

    setSubmitting(true);
    try {
      if (isEdit) {
        await propertiesApi.update(id, payload);
        notify('Listing updated successfully.');
      } else {
        await propertiesApi.create(payload);
        notify('Listing created successfully.');
      }
      navigate('/dashboard');
    } catch (err) {
      if (err.details?.length) {
        const fieldErrors = {};
        err.details.forEach((d) => (fieldErrors[d.field] = d.message));
        setErrors(fieldErrors);
      }
      notify(err.message || 'Could not save listing', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner label="Loading listing..." />;

  return (
    <>
      <header className="flex items-center justify-between px-gutter py-md bg-surface shadow-sm sticky top-0 z-40">
        <div className="flex flex-col">
          <h1 className="font-heading text-headline-md text-primary font-bold">
            {isEdit ? 'Edit Listing' : 'Create New Listing'}
          </h1>
          <p className="text-caption font-body text-on-surface-variant">
            {isEdit ? 'Update your property details' : 'Add a new property to the marketplace'}
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-gutter pb-24 md:pb-gutter">
        <form
          onSubmit={submit}
          noValidate
          className="max-w-3xl mx-auto glass-card rounded-xl p-lg border border-outline-variant shadow-card space-y-lg"
        >
          <InputField label="Title" name="title" placeholder="e.g. Modern Apartment in Downtown" value={form.title} onChange={update('title')} error={errors.title} />

          <div className="flex flex-col gap-xs">
            <label className="font-body text-label-md text-primary">Description</label>
            <textarea
              rows="5"
              className={`w-full px-md py-3 bg-surface-container-lowest border-[1.5px] rounded-lg outline-none transition-all font-body text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary ${errors.description ? 'border-error' : 'border-outline-variant'}`}
              placeholder="Describe the property..."
              value={form.description}
              onChange={update('description')}
            />
            {errors.description && <span className="text-error text-caption">{errors.description}</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <InputField label="Price (FCFA)" type="number" min="0" name="price" placeholder="150000" value={form.price} onChange={update('price')} error={errors.price} />
            <SelectField label="Listing Type" value={form.listingType} onChange={update('listingType')} options={LISTING_TYPES} />
            <SelectField label="Property Type" value={form.propertyType} onChange={update('propertyType')} options={PROPERTY_TYPES} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <InputField label="City / Area" name="city" placeholder="Molyko" value={form.city} onChange={update('city')} error={errors.city} />
            <InputField label="Country" name="country" placeholder="Cameroon" value={form.country} onChange={update('country')} error={errors.country} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
            <InputField label="Bedrooms" type="number" min="0" name="bedrooms" placeholder="3" value={form.bedrooms} onChange={update('bedrooms')} />
            <InputField label="Bathrooms" type="number" min="0" step="0.5" name="bathrooms" placeholder="2" value={form.bathrooms} onChange={update('bathrooms')} />
            <InputField label="Area (sqft)" type="number" min="0" name="area" placeholder="2400" value={form.area} onChange={update('area')} />
            <SelectField label="Status" value={form.status} onChange={update('status')} options={STATUSES} />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-body text-label-md text-primary">Image URLs</label>
            <textarea
              rows="3"
              className="w-full px-md py-3 bg-surface-container-lowest border-[1.5px] border-outline-variant rounded-lg outline-none transition-all font-body text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary"
              placeholder="One URL per line (or comma separated)"
              value={form.imagesText}
              onChange={update('imagesText')}
            />
            <span className="text-caption text-on-surface-variant">Paste links to property photos. The first becomes the cover image.</span>
          </div>

          <div className="flex gap-sm justify-end pt-sm">
            <Button type="button" variant="ghost" onClick={() => navigate('/dashboard')}>Cancel</Button>
            <Button type="submit" loading={submitting} icon={isEdit ? 'save' : 'add'}>
              {isEdit ? 'Save Changes' : 'Create Listing'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-xs">
      <label className="font-body text-label-md text-primary">{label}</label>
      <select
        value={value}
        onChange={onChange}
        className="w-full px-md py-3 bg-surface-container-lowest border-[1.5px] border-outline-variant rounded-lg outline-none transition-all font-body text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
