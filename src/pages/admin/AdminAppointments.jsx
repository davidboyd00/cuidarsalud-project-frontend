import { useState, useEffect, useCallback } from 'react';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Search,
  RefreshCw,
  Check,
  X,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Home,
  Building2,
  Eye,
  CheckCircle,
  XCircle,
  PlayCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '../../components/common';
import { appointmentsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const STATUS_CONFIG = {
  PENDING: {
    label: 'Pendiente',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: AlertCircle,
  },
  CONFIRMED: {
    label: 'Confirmada',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: CheckCircle,
  },
  IN_PROGRESS: {
    label: 'En Progreso',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: PlayCircle,
  },
  COMPLETED: {
    label: 'Completada',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: Check,
  },
  CANCELLED: {
    label: 'Cancelada',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: XCircle,
  },
  NO_SHOW: {
    label: 'No Asistió',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: X,
  },
};

const APPOINTMENT_TYPE_CONFIG = {
  LOCAL: {
    label: 'En Local',
    color: 'bg-primary-100 text-primary-700',
    icon: Building2,
  },
  DOMICILIO: {
    label: 'A Domicilio',
    color: 'bg-accent-100 text-accent-700',
    icon: Home,
  },
};

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const [filters, setFilters] = useState({
    status: '',
    date: new Date().toISOString().split('T')[0],
    search: '',
    appointmentType: '',
  });

  const fetchAppointments = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    
    try {
      const params = {
        ...filters,
      };
      
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });
      
      const response = await appointmentsAPI.getAll(params);
      setAppointments(response.data.data || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      if (!silent) {
        toast.error('Error al cargar las citas');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      fetchAppointments(true);
    }, 30000);
    
    return () => clearInterval(interval);
  }, [fetchAppointments]);

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await appointmentsAPI.updateStatus(appointmentId, newStatus);
      toast.success(`Estado actualizado a ${STATUS_CONFIG[newStatus].label}`);
      fetchAppointments(true);
      setShowDetailModal(false);
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Error al actualizar el estado');
    }
  };

  const handleDateChange = (direction) => {
    const currentDate = new Date(filters.date);
    currentDate.setDate(currentDate.getDate() + direction);
    setFilters(prev => ({
      ...prev,
      date: currentDate.toISOString().split('T')[0],
    }));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CL', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const isToday = (dateString) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  // Agrupar citas por hora
  const groupedAppointments = appointments.reduce((acc, apt) => {
    const time = apt.startTime;
    if (!acc[time]) {
      acc[time] = [];
    }
    acc[time].push(apt);
    return acc;
  }, {});

  const sortedTimes = Object.keys(groupedAppointments).sort();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-800">
            Agenda de Citas
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Gestiona las citas y atenciones del centro
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchAppointments(true)}
            disabled={refreshing}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            title="Actualizar"
          >
            <RefreshCw className={`w-5 h-5 text-slate-600 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          
          {refreshing && (
            <span className="text-xs text-slate-500">Actualizando...</span>
          )}
        </div>
      </div>

      {/* Date Navigator */}
      <div className="card">
        <div className="flex items-center justify-between">
          <button
            onClick={() => handleDateChange(-1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-semibold text-primary-800 capitalize">
                {formatDate(filters.date)}
              </h2>
              {isToday(filters.date) && (
                <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                  Hoy
                </span>
              )}
            </div>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
              className="mt-2 text-sm text-slate-500 bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>
          
          <button
            onClick={() => handleDateChange(1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, RUT o teléfono..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="input pl-10 py-2"
            />
          </div>
          
          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="input py-2 w-auto"
          >
            <option value="">Todos los estados</option>
            {Object.entries(STATUS_CONFIG).map(([value, config]) => (
              <option key={value} value={value}>{config.label}</option>
            ))}
          </select>
          
          {/* Appointment Type Filter */}
          <select
            value={filters.appointmentType}
            onChange={(e) => setFilters(prev => ({ ...prev, appointmentType: e.target.value }))}
            className="input py-2 w-auto"
          >
            <option value="">Local y Domicilio</option>
            <option value="LOCAL">Solo en Local</option>
            <option value="DOMICILIO">Solo a Domicilio</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { 
            label: 'Total del día', 
            value: appointments.length,
            color: 'bg-slate-100 text-slate-700'
          },
          { 
            label: 'Pendientes', 
            value: appointments.filter(a => a.status === 'PENDING').length,
            color: 'bg-yellow-100 text-yellow-700'
          },
          { 
            label: 'Confirmadas', 
            value: appointments.filter(a => a.status === 'CONFIRMED').length,
            color: 'bg-blue-100 text-blue-700'
          },
          { 
            label: 'A Domicilio', 
            value: appointments.filter(a => a.appointmentType === 'DOMICILIO').length,
            color: 'bg-accent-100 text-accent-700'
          },
        ].map((stat, index) => (
          <div key={index} className={`rounded-xl p-4 ${stat.color}`}>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm opacity-80">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="card text-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-500 mx-auto" />
          <p className="text-slate-500 mt-2">Cargando citas...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="card text-center py-12">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            No hay citas para este día
          </h3>
          <p className="text-slate-500">
            Selecciona otra fecha o ajusta los filtros
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedTimes.map((time) => (
            <div key={time} className="card">
              {/* Time Header */}
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <span className="text-lg font-bold text-primary-800">{time}</span>
                  <span className="text-slate-400 ml-2">hrs</span>
                </div>
                <span className="ml-auto text-sm text-slate-500">
                  {groupedAppointments[time].length} cita(s)
                </span>
              </div>
              
              {/* Appointments at this time */}
              <div className="space-y-3">
                {groupedAppointments[time].map((appointment) => {
                  const statusConfig = STATUS_CONFIG[appointment.status];
                  const typeConfig = APPOINTMENT_TYPE_CONFIG[appointment.appointmentType] || APPOINTMENT_TYPE_CONFIG.LOCAL;
                  const StatusIcon = statusConfig?.icon || AlertCircle;
                  const TypeIcon = typeConfig?.icon || Building2;
                  
                  return (
                    <div
                      key={appointment.id}
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedAppointment(appointment);
                        setShowDetailModal(true);
                      }}
                    >
                      {/* Service & Patient Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-slate-800 truncate">
                            {appointment.service?.title}
                          </h4>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${typeConfig?.color}`}>
                            <TypeIcon className="w-3 h-3" />
                            {typeConfig?.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {appointment.patientName}
                          </span>
                          <span className="text-slate-400">
                            {appointment.patientRut}
                          </span>
                        </div>
                        {appointment.appointmentType === 'DOMICILIO' && appointment.address && (
                          <div className="flex items-center gap-1 mt-1 text-sm text-accent-600">
                            <MapPin className="w-4 h-4" />
                            {appointment.address}
                          </div>
                        )}
                      </div>
                      
                      {/* Status Badge */}
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig?.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        {statusConfig?.label}
                      </div>
                      
                      {/* Action Button */}
                      <button
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAppointment(appointment);
                          setShowDetailModal(true);
                        }}
                      >
                        <Eye className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-bold text-primary-800">
                  Detalle de Cita
                </h2>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Service Info */}
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">
                  {selectedAppointment.service?.title}
                </h3>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                    APPOINTMENT_TYPE_CONFIG[selectedAppointment.appointmentType]?.color || 'bg-slate-100 text-slate-700'
                  }`}>
                    {selectedAppointment.appointmentType === 'LOCAL' ? (
                      <Building2 className="w-4 h-4" />
                    ) : (
                      <Home className="w-4 h-4" />
                    )}
                    {APPOINTMENT_TYPE_CONFIG[selectedAppointment.appointmentType]?.label || 'En Local'}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${
                    STATUS_CONFIG[selectedAppointment.status]?.color
                  }`}>
                    {STATUS_CONFIG[selectedAppointment.status]?.label}
                  </span>
                </div>
              </div>
              
              {/* Date & Time */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary-500" />
                  <span className="font-medium">
                    {new Date(selectedAppointment.date).toLocaleDateString('es-CL', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-500" />
                  <span className="font-medium">
                    {selectedAppointment.startTime} - {selectedAppointment.endTime}
                  </span>
                </div>
              </div>
              
              {/* Patient Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">Datos del Paciente</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-slate-400" />
                    <span>{selectedAppointment.patientName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 text-slate-400 text-center text-sm font-mono">RUT</span>
                    <span>{selectedAppointment.patientRut}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <a href={`mailto:${selectedAppointment.patientEmail}`} className="text-primary-600 hover:underline">
                      {selectedAppointment.patientEmail}
                    </a>
                  </div>
                  {selectedAppointment.patientPhone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-slate-400" />
                      <a href={`tel:${selectedAppointment.patientPhone}`} className="text-primary-600 hover:underline">
                        {selectedAppointment.patientPhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Address (if domicilio) */}
              {selectedAppointment.appointmentType === 'DOMICILIO' && selectedAppointment.address && (
                <div className="p-4 bg-accent-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-accent-800">Dirección de atención</p>
                      <p className="text-accent-700">{selectedAppointment.address}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Notes */}
              {selectedAppointment.notes && (
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-sm text-slate-500 mb-1">Notas:</p>
                  <p className="text-slate-700">{selectedAppointment.notes}</p>
                </div>
              )}
              
              {/* Actions */}
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">Cambiar Estado</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedAppointment.status === 'PENDING' && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => handleStatusChange(selectedAppointment.id, 'CONFIRMED')}
                        className="w-full"
                      >
                        <Check className="w-4 h-4" />
                        Confirmar
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => handleStatusChange(selectedAppointment.id, 'CANCELLED')}
                        className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                        Cancelar
                      </Button>
                    </>
                  )}
                  {selectedAppointment.status === 'CONFIRMED' && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => handleStatusChange(selectedAppointment.id, 'IN_PROGRESS')}
                        className="w-full"
                      >
                        <PlayCircle className="w-4 h-4" />
                        Iniciar
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => handleStatusChange(selectedAppointment.id, 'NO_SHOW')}
                        className="w-full"
                      >
                        <X className="w-4 h-4" />
                        No Asistió
                      </Button>
                    </>
                  )}
                  {selectedAppointment.status === 'IN_PROGRESS' && (
                    <Button
                      variant="primary"
                      onClick={() => handleStatusChange(selectedAppointment.id, 'COMPLETED')}
                      className="w-full col-span-2"
                    >
                      <Check className="w-4 h-4" />
                      Marcar Completada
                    </Button>
                  )}
                  {(selectedAppointment.status === 'COMPLETED' || 
                    selectedAppointment.status === 'CANCELLED' || 
                    selectedAppointment.status === 'NO_SHOW') && (
                    <div className="col-span-2 text-center text-slate-500 py-2">
                      Esta cita ya fue finalizada
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAppointments;