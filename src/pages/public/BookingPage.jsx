import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Check,
  AlertCircle,
  Heart,
  Loader2,
  Building2,
  Home,
} from 'lucide-react';
import { Button, Loading } from '../../components/common';
import { servicesAPI, bookingAPI } from '../../services/api';
import toast from 'react-hot-toast';

const DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [calendarDays, setCalendarDays] = useState([]);
  
  const [formData, setFormData] = useState({
    patientName: '',
    patientRut: '',
    patientEmail: '',
    patientPhone: '',
    appointmentType: '',
    address: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState({});
  
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getAll();
        setServices(response.data.data || []);
        
        const serviceId = searchParams.get('servicio');
        if (serviceId) {
          const service = response.data.data?.find(s => s.id === serviceId);
          if (service) {
            setSelectedService(service);
            setStep(2);
          }
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        toast.error('Error al cargar los servicios');
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [searchParams]);

  useEffect(() => {
    generateCalendarDays();
  }, [currentMonth, currentYear]);

  useEffect(() => {
    if (selectedDate && selectedService) {
      fetchAvailableSlots();
    }
  }, [selectedDate, selectedService]);

  const generateCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = [];
    
    for (let i = 0; i < startingDay; i++) {
      days.push({ day: null, disabled: true });
    }
    
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isPast = date < today;
      const isSunday = date.getDay() === 0;
      
      days.push({
        day,
        date: date.toISOString().split('T')[0],
        disabled: isPast || isSunday,
        isPast,
        isSunday,
        isToday: date.toDateString() === today.toDateString(),
      });
    }
    
    setCalendarDays(days);
  };

  const fetchAvailableSlots = async () => {
    setLoadingSlots(true);
    setAvailableSlots([]);
    setSelectedSlot(null);
    
    try {
      const response = await bookingAPI.getSlots(selectedDate, selectedService.id);
      const slots = response.data.data?.slots || [];
      setAvailableSlots(slots.filter(slot => slot.available));
    } catch (error) {
      console.error('Error fetching slots:', error);
      toast.error('Error al cargar horarios disponibles');
    } finally {
      setLoadingSlots(false);
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const validateRut = (rut) => {
    if (!rut) return false;
    const cleanRut = rut.replace(/[.-]/g, '').toUpperCase();
    if (cleanRut.length < 8 || cleanRut.length > 9) return false;
    
    const body = cleanRut.slice(0, -1);
    const verifier = cleanRut.slice(-1);
    
    let sum = 0;
    let multiplier = 2;
    
    for (let i = body.length - 1; i >= 0; i--) {
      sum += parseInt(body[i]) * multiplier;
      multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }
    
    const expectedVerifier = 11 - (sum % 11);
    let calculatedVerifier;
    
    if (expectedVerifier === 11) calculatedVerifier = '0';
    else if (expectedVerifier === 10) calculatedVerifier = 'K';
    else calculatedVerifier = expectedVerifier.toString();
    
    return verifier === calculatedVerifier;
  };

  const formatRut = (value) => {
    let rut = value.replace(/[^0-9kK]/g, '').toUpperCase();
    
    if (rut.length > 1) {
      const body = rut.slice(0, -1);
      const verifier = rut.slice(-1);
      
      let formattedBody = '';
      for (let i = body.length - 1, j = 0; i >= 0; i--, j++) {
        if (j > 0 && j % 3 === 0) {
          formattedBody = '.' + formattedBody;
        }
        formattedBody = body[i] + formattedBody;
      }
      
      rut = formattedBody + '-' + verifier;
    }
    
    return rut;
  };

  const handleRutChange = (e) => {
    const formatted = formatRut(e.target.value);
    setFormData({ ...formData, patientRut: formatted });
    
    if (formatted.length >= 9) {
      if (!validateRut(formatted)) {
        setFormErrors({ ...formErrors, patientRut: 'RUT inválido' });
      } else {
        const { patientRut, ...rest } = formErrors;
        setFormErrors(rest);
      }
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.patientName.trim()) {
      errors.patientName = 'El nombre es requerido';
    }
    
    if (!formData.patientRut.trim()) {
      errors.patientRut = 'El RUT es requerido';
    } else if (!validateRut(formData.patientRut)) {
      errors.patientRut = 'RUT inválido';
    }
    
    if (!formData.patientEmail.trim()) {
      errors.patientEmail = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.patientEmail)) {
      errors.patientEmail = 'Correo inválido';
    }
    
    if (!formData.appointmentType) {
      errors.appointmentType = 'Selecciona dónde deseas la atención';
    }
    
    if (formData.appointmentType === 'DOMICILIO' && !formData.address.trim()) {
      errors.address = 'La dirección es obligatoria para atención a domicilio';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error('Por favor corrige los errores del formulario');
      return;
    }
    
    setSubmitting(true);
    
    try {
      const response = await bookingAPI.create({
        serviceId: selectedService.id,
        date: selectedDate,
        startTime: selectedSlot.startTime,
        ...formData,
      });
      
      setBookingResult(response.data.data);
      setStep(4);
      toast.success('¡Cita agendada exitosamente!');
    } catch (error) {
      console.error('Error creating booking:', error);
      const message = error.response?.data?.message || 'Error al agendar la cita';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-slate-50 pt-24 pb-12">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-800 mb-3">
            Agendar Hora
          </h1>
          <p className="text-slate-600">
            Reserva tu atención en simples pasos
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Servicio' },
              { num: 2, label: 'Fecha y Hora' },
              { num: 3, label: 'Datos' },
              { num: 4, label: 'Confirmación' },
            ].map((s, index) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      step >= s.num
                        ? 'bg-primary-500 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                  </div>
                  <span className={`text-xs mt-2 ${step >= s.num ? 'text-primary-600' : 'text-slate-400'}`}>
                    {s.label}
                  </span>
                </div>
                {index < 3 && (
                  <div
                    className={`w-16 sm:w-24 h-1 mx-2 rounded ${
                      step > s.num ? 'bg-primary-500' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-xl font-semibold text-primary-800 mb-6 text-center">
                Selecciona el servicio que necesitas
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setSelectedService(service);
                      setStep(2);
                    }}
                    className={`card-hover text-left p-5 ${
                      selectedService?.id === service.id
                        ? 'ring-2 ring-primary-500 bg-primary-50'
                        : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Heart className="w-6 h-6 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary-800 mb-1">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-500 mb-2">
                          {service.shortDescription}
                        </p>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="font-semibold text-primary-600">
                            ${Number(service.price).toLocaleString('es-CL')}
                          </span>
                          {service.duration && (
                            <span className="text-slate-400">
                              • {service.duration} min
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Date and Time */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Calendar */}
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <button
                      onClick={handlePrevMonth}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <h3 className="font-semibold text-primary-800">
                      {MONTHS[currentMonth]} {currentYear}
                    </h3>
                    <button
                      onClick={handleNextMonth}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-slate-600" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {DAYS.map((day) => (
                      <div
                        key={day}
                        className="text-center text-xs font-medium text-slate-500 py-2"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((dayObj, index) => (
                      <button
                        key={index}
                        disabled={dayObj.disabled || !dayObj.day}
                        onClick={() => setSelectedDate(dayObj.date)}
                        className={`
                          aspect-square flex items-center justify-center text-sm rounded-lg transition-all
                          ${!dayObj.day ? 'invisible' : ''}
                          ${dayObj.disabled 
                            ? 'text-slate-300 cursor-not-allowed' 
                            : 'hover:bg-primary-100 cursor-pointer'
                          }
                          ${dayObj.isToday && !dayObj.disabled
                            ? 'ring-2 ring-primary-300'
                            : ''
                          }
                          ${selectedDate === dayObj.date
                            ? 'bg-primary-500 text-white hover:bg-primary-600'
                            : ''
                          }
                        `}
                      >
                        {dayObj.day}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 text-xs text-slate-500 flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-slate-200 rounded" /> No disponible
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-primary-500 rounded" /> Seleccionado
                    </span>
                  </div>
                </div>

                {/* Time Slots */}
                <div className="card">
                  <h3 className="font-semibold text-primary-800 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Horarios disponibles
                  </h3>

                  {!selectedDate ? (
                    <div className="text-center py-12 text-slate-500">
                      <Calendar className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                      <p>Selecciona una fecha para ver los horarios</p>
                    </div>
                  ) : loadingSlots ? (
                    <div className="text-center py-12">
                      <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary-500" />
                      <p className="text-slate-500 mt-2">Cargando horarios...</p>
                    </div>
                  ) : availableSlots.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                      <AlertCircle className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                      <p>No hay horarios disponibles para esta fecha</p>
                      <p className="text-sm mt-1">Intenta con otra fecha</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.startTime}
                          onClick={() => setSelectedSlot(slot)}
                          className={`
                            py-3 px-4 rounded-xl text-sm font-medium transition-all
                            ${selectedSlot?.startTime === slot.startTime
                              ? 'bg-primary-500 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-primary-100'
                            }
                          `}
                        >
                          {slot.startTime}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedService && (
                <div className="mt-6 p-4 bg-primary-50 rounded-xl">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <span className="text-sm text-primary-600">Servicio seleccionado:</span>
                      <p className="font-semibold text-primary-800">{selectedService.title}</p>
                    </div>
                    {selectedDate && (
                      <div>
                        <span className="text-sm text-primary-600">Fecha:</span>
                        <p className="font-semibold text-primary-800">
                          {new Date(selectedDate + 'T12:00:00').toLocaleDateString('es-CL', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long'
                          })}
                        </p>
                      </div>
                    )}
                    {selectedSlot && (
                      <div>
                        <span className="text-sm text-primary-600">Hora:</span>
                        <p className="font-semibold text-primary-800">{selectedSlot.startTime} hrs</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-8">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <ChevronLeft className="w-4 h-4" />
                  Volver
                </Button>
                <Button
                  variant="primary"
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedSlot}
                >
                  Continuar
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Patient Data */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2 card">
                  <h3 className="font-semibold text-primary-800 mb-6 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Datos del paciente
                  </h3>

                  <div className="space-y-5">
                    {/* Appointment Type Selection */}
                    <div>
                      <label className="label">¿Dónde deseas la atención? *</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, appointmentType: 'LOCAL' })}
                          className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                            formData.appointmentType === 'LOCAL'
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-slate-200 hover:border-primary-300'
                          }`}
                        >
                          <Building2 className={`w-8 h-8 ${
                            formData.appointmentType === 'LOCAL' ? 'text-primary-600' : 'text-slate-400'
                          }`} />
                          <span className={`font-medium ${
                            formData.appointmentType === 'LOCAL' ? 'text-primary-800' : 'text-slate-600'
                          }`}>
                            En el Local
                          </span>
                          <span className="text-xs text-slate-500">
                            Benavente 85, Ovalle
                          </span>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, appointmentType: 'DOMICILIO' })}
                          className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                            formData.appointmentType === 'DOMICILIO'
                              ? 'border-accent-500 bg-accent-50'
                              : 'border-slate-200 hover:border-accent-300'
                          }`}
                        >
                          <Home className={`w-8 h-8 ${
                            formData.appointmentType === 'DOMICILIO' ? 'text-accent-600' : 'text-slate-400'
                          }`} />
                          <span className={`font-medium ${
                            formData.appointmentType === 'DOMICILIO' ? 'text-accent-800' : 'text-slate-600'
                          }`}>
                            A Domicilio
                          </span>
                          <span className="text-xs text-slate-500">
                            Vamos a tu casa
                          </span>
                        </button>
                      </div>
                      {formErrors.appointmentType && (
                        <p className="text-sm text-accent-500 mt-1">{formErrors.appointmentType}</p>
                      )}
                    </div>

                    {/* Address (only if DOMICILIO) */}
                    {formData.appointmentType === 'DOMICILIO' && (
                      <div className="animate-fade-in">
                        <label htmlFor="address" className="label">
                          Dirección de atención *
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            id="address"
                            name="address"
                            className={`input pl-10 ${formErrors.address ? 'input-error' : ''}`}
                            placeholder="Ej: Av. Libertad 123, Ovalle"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          />
                        </div>
                        {formErrors.address && (
                          <p className="text-sm text-accent-500 mt-1">{formErrors.address}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <label htmlFor="patientName" className="label">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        id="patientName"
                        name="patientName"
                        className={`input ${formErrors.patientName ? 'input-error' : ''}`}
                        placeholder="Ej: Juan Pérez González"
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      />
                      {formErrors.patientName && (
                        <p className="text-sm text-accent-500 mt-1">{formErrors.patientName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patientRut" className="label">
                        RUT *
                      </label>
                      <input
                        type="text"
                        id="patientRut"
                        name="patientRut"
                        className={`input ${formErrors.patientRut ? 'input-error' : ''}`}
                        placeholder="Ej: 12.345.678-9"
                        value={formData.patientRut}
                        onChange={handleRutChange}
                        maxLength={12}
                      />
                      {formErrors.patientRut && (
                        <p className="text-sm text-accent-500 mt-1">{formErrors.patientRut}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patientEmail" className="label">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        id="patientEmail"
                        name="patientEmail"
                        className={`input ${formErrors.patientEmail ? 'input-error' : ''}`}
                        placeholder="Ej: correo@ejemplo.com"
                        value={formData.patientEmail}
                        onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                      />
                      {formErrors.patientEmail && (
                        <p className="text-sm text-accent-500 mt-1">{formErrors.patientEmail}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patientPhone" className="label">
                        Teléfono (opcional)
                      </label>
                      <input
                        type="tel"
                        id="patientPhone"
                        name="patientPhone"
                        className="input"
                        placeholder="Ej: +56 9 1234 5678"
                        value={formData.patientPhone}
                        onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="notes" className="label">
                        Notas adicionales (opcional)
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        className="input min-h-[100px] resize-none"
                        placeholder="Información adicional que debamos saber..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="card h-fit">
                  <h3 className="font-semibold text-primary-800 mb-4">
                    Resumen de tu cita
                  </h3>
                  
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-slate-500">Servicio</p>
                        <p className="font-medium text-slate-800">{selectedService?.title}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-slate-500">Fecha</p>
                        <p className="font-medium text-slate-800">
                          {selectedDate && new Date(selectedDate + 'T12:00:00').toLocaleDateString('es-CL', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-slate-500">Hora</p>
                        <p className="font-medium text-slate-800">{selectedSlot?.startTime} hrs</p>
                      </div>
                    </div>
                    
                    {formData.appointmentType && (
                      <div className="flex items-start gap-3">
                        {formData.appointmentType === 'LOCAL' ? (
                          <Building2 className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Home className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="text-slate-500">Tipo de atención</p>
                          <p className="font-medium text-slate-800">
                            {formData.appointmentType === 'LOCAL' ? 'En el Local' : 'A Domicilio'}
                          </p>
                          {formData.appointmentType === 'DOMICILIO' && formData.address && (
                            <p className="text-sm text-slate-500 mt-1">{formData.address}</p>
                          )}
                        </div>
                      </div>
                    )}
                    
                    <hr className="border-slate-200" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Precio</span>
                      <span className="text-xl font-bold text-primary-700">
                        ${Number(selectedService?.price).toLocaleString('es-CL')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <Button variant="ghost" onClick={() => setStep(2)}>
                  <ChevronLeft className="w-4 h-4" />
                  Volver
                </Button>
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Agendando...
                    </>
                  ) : (
                    <>
                      Confirmar Cita
                      <Check className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && bookingResult && (
            <div className="animate-fade-in">
              <div className="card max-w-2xl mx-auto text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                
                <h2 className="text-2xl font-display font-bold text-primary-800 mb-2">
                  ¡Cita agendada exitosamente!
                </h2>
                <p className="text-slate-600 mb-8">
                  Hemos enviado los detalles a tu correo electrónico
                </p>

                <div className="bg-slate-50 rounded-xl p-6 text-left mb-8">
                  <h3 className="font-semibold text-primary-800 mb-4">Detalles de tu cita</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">Servicio</p>
                      <p className="font-medium text-slate-800">{bookingResult.service}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Fecha</p>
                      <p className="font-medium text-slate-800">
                        {new Date(bookingResult.date).toLocaleDateString('es-CL', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Hora</p>
                      <p className="font-medium text-slate-800">{bookingResult.startTime} hrs</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Tipo de atención</p>
                      <p className="font-medium text-slate-800">
                        {bookingResult.appointmentType === 'LOCAL' ? 'En el Local' : 'A Domicilio'}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Paciente</p>
                      <p className="font-medium text-slate-800">{bookingResult.patientName}</p>
                    </div>
                    {bookingResult.appointmentType === 'DOMICILIO' && bookingResult.address && (
                      <div className="sm:col-span-2">
                        <p className="text-slate-500">Dirección</p>
                        <p className="font-medium text-slate-800">{bookingResult.address}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-left">
                  <p className="text-sm text-amber-800">
                    <strong>Importante:</strong> Si necesitas cancelar o modificar tu cita, 
                    usa el enlace que enviamos a tu correo electrónico. Recuerda que debes 
                    cancelar con al menos 2 horas de anticipación.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="primary" onClick={() => navigate('/')}>
                    Volver al inicio
                  </Button>
                  <Button variant="secondary" onClick={() => {
                    setStep(1);
                    setSelectedService(null);
                    setSelectedDate(null);
                    setSelectedSlot(null);
                    setFormData({
                      patientName: '',
                      patientRut: '',
                      patientEmail: '',
                      patientPhone: '',
                      appointmentType: '',
                      address: '',
                      notes: '',
                    });
                    setBookingResult(null);
                  }}>
                    Agendar otra cita
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;