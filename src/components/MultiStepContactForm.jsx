import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Droplet, DoorOpen, Home, Warehouse, Building, Briefcase, CheckCircle2, AlertCircle, MapPin, User, FileText, Check, ListChecks } from 'lucide-react';
import { locationsWithSlugs } from '@/data/locationsData';
import { Link } from 'react-router-dom';

const services = [
  { id: 'upvc', title: 'UPVC Window Spraying', icon: <Droplet className="w-8 h-8" /> },
  { id: 'doors', title: 'Door Spraying', icon: <DoorOpen className="w-8 h-8" /> },
  { id: 'kitchen', title: 'Kitchen & Bedroom Furniture', icon: <Home className="w-8 h-8" /> },
  { id: 'garage', title: 'Garage Door & Shop Front', icon: <Building className="w-8 h-8" /> },
  { id: 'commercial', title: 'Aluminium Cladding & Warehouse', icon: <Warehouse className="w-8 h-8" /> },
  { id: 'fascias', title: 'Fascias, Soffits & Guttering', icon: <Briefcase className="w-8 h-8" /> },
];

const MultiStepContactForm = ({ onSubmitSuccess }) => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '', location: '', propertyDetails: '', name: '', email: '', phone: '', additionalInfo: '', gdprConsent: false,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const totalSteps = 6;

  const validateStep = () => {
    const newErrors = {};
    let isValid = true;
    if (step === 1) { if (!formData.serviceType) { newErrors.serviceType = 'Please select a service type.'; isValid = false; } }
    else if (step === 2) { if (!formData.location.trim()) { newErrors.location = 'Please enter location.'; isValid = false; } }
    else if (step === 3) { if (!formData.propertyDetails.trim()) { newErrors.propertyDetails = 'Please provide details.'; isValid = false; } }
    else if (step === 4) {
      if (!formData.name.trim()) { newErrors.name = 'Required.'; isValid = false; }
      if (!formData.email.match(/^\S+@\S+\.\S+$/)) { newErrors.email = 'Invalid email.'; isValid = false; }
      if (!formData.phone.trim()) { newErrors.phone = 'Required.'; isValid = false; }
    } else if (step === 5) {
      if (!formData.gdprConsent) { newErrors.gdprConsent = 'Consent required.'; isValid = false; }
    }
    setErrors(newErrors);
    return isValid;
  };

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setIsSubmitted(true);
      if (onSubmitSuccess) onSubmitSuccess(formData);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">1. Service Type</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => updateFormData('serviceType', service.id)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col items-center text-center gap-4 ${
                    formData.serviceType === service.id
                      ? 'border-accent bg-accent/5'
                      : 'border-secondary bg-white hover:border-accent/50'
                  }`}
                >
                  <div className={formData.serviceType === service.id ? 'text-accent' : 'text-gray-400'}>{service.icon}</div>
                  <span className="font-semibold text-primary">{service.title}</span>
                </div>
              ))}
            </div>
            {errors.serviceType && <p className="text-destructive text-sm mt-2">{errors.serviceType}</p>}
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">2. Location</h3>
            <div>
              <Label className="text-gray-700">Enter your postcode or full address *</Label>
              <Input 
                value={formData.location} 
                onChange={(e) => updateFormData('location', e.target.value)}
                className={`mt-2 border-secondary bg-white text-gray-900 ${errors.location ? 'border-destructive' : ''}`}
              />
              {errors.location && <p className="text-destructive text-sm mt-2">{errors.location}</p>}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">3. Property Details</h3>
            <div>
              <Label className="text-gray-700">Tell us about the property and what needs spraying *</Label>
              <Textarea 
                rows={5} value={formData.propertyDetails} onChange={(e) => updateFormData('propertyDetails', e.target.value)}
                className={`mt-2 border-secondary bg-white text-gray-900 ${errors.propertyDetails ? 'border-destructive' : ''}`}
              />
              {errors.propertyDetails && <p className="text-destructive text-sm mt-2">{errors.propertyDetails}</p>}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">4. Contact Information</h3>
            <div className="space-y-4">
              <div>
                <Label className="text-gray-700">Full Name *</Label>
                <Input value={formData.name} onChange={(e) => updateFormData('name', e.target.value)} className="mt-1 border-secondary bg-white text-gray-900" />
              </div>
              <div>
                <Label className="text-gray-700">Email Address *</Label>
                <Input type="email" value={formData.email} onChange={(e) => updateFormData('email', e.target.value)} className="mt-1 border-secondary bg-white text-gray-900" />
              </div>
              <div>
                <Label className="text-gray-700">Phone Number *</Label>
                <Input type="tel" value={formData.phone} onChange={(e) => updateFormData('phone', e.target.value)} className="mt-1 border-secondary bg-white text-gray-900" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">5. Additional Info</h3>
            <div>
              <Label className="text-gray-700">Any other requirements? (Optional)</Label>
              <Textarea value={formData.additionalInfo} onChange={(e) => updateFormData('additionalInfo', e.target.value)} rows={4} className="mt-2 border-secondary bg-white text-gray-900" />
            </div>
            <div className="flex items-start space-x-3 mt-6 p-4 bg-gray-50 rounded-lg border border-secondary">
              <Checkbox id="gdpr" checked={formData.gdprConsent} onCheckedChange={(checked) => updateFormData('gdprConsent', checked)} />
              <div className="grid gap-1.5 leading-none">
                <label htmlFor="gdpr" className="text-sm font-medium text-gray-700">I consent to having this website store my submitted info.</label>
                {errors.gdprConsent && <p className="text-destructive text-xs">{errors.gdprConsent}</p>}
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">6. Review & Submit</h3>
            <div className="bg-gray-50 border border-secondary rounded-xl p-6 space-y-4">
               <p className="text-gray-700">Please review your information above. Click submit when you are ready to send your inquiry.</p>
            </div>
          </div>
        );
      default: return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white border border-secondary p-8 rounded-2xl text-center shadow-lg">
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-accent" />
        </div>
        <h2 className="text-3xl font-bold text-primary mb-4">Thank You!</h2>
        <p className="text-gray-600 mb-6">Your inquiry has been received. We'll get back to you within 24-48 hours.</p>
        <Button asChild className="w-full sm:w-auto"><Link to="/">Return to Home</Link></Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-secondary shadow-lg overflow-hidden w-full max-w-4xl mx-auto">
      <div className="bg-gray-50 px-6 py-4 border-b border-secondary flex flex-col gap-2">
        <div className="flex justify-between items-center text-sm font-semibold">
          <span className="text-gray-500">Step {step} of {totalSteps}</span>
          <span className="text-accent">{Math.round((step / totalSteps) * 100)}% Completed</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <motion.div className="h-full bg-accent" initial={{ width: 0 }} animate={{ width: `${(step / totalSteps) * 100}%` }} transition={{ duration: 0.3 }} />
        </div>
      </div>
      <div className="p-6 md:p-10 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-secondary flex justify-between items-center">
        <Button variant="outline" onClick={() => setStep(prev => Math.max(prev - 1, 1))} disabled={step === 1} className="text-primary border-secondary bg-white hover:bg-gray-100">Back</Button>
        {step < totalSteps ? (
          <Button onClick={() => { if (validateStep()) setStep(prev => Math.min(prev + 1, totalSteps)); }}>Next Step</Button>
        ) : (
          <Button onClick={handleSubmit}>Submit Inquiry</Button>
        )}
      </div>
    </div>
  );
};

export default MultiStepContactForm;