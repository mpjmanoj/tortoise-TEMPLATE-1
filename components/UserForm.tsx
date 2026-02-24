import React, { useState, useRef, useEffect } from 'react';
import { UserData } from '../types';
import { X, Camera, Crop, Pencil, Mail, ChevronDown, ChevronRight } from 'lucide-react';
import { COUNTRY_CODES } from '../utils/countries';

interface UserFormProps {
  userData: UserData;
  setUserData: (data: UserData) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({ userData, setUserData, onBack, onContinue }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cropperImageRef = useRef<HTMLImageElement>(null);

  const [error, setError] = useState<string>('');

  // Modal States
  const [showCamera, setShowCamera] = useState(false);
  const [showCropper, setShowCropper] = useState(false);

  // Temporary image storage for cropping
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [cropper, setCropper] = useState<any>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  // --- Photo Input Handlers (UNCHANGED LOGIC) ---

  useEffect(() => {
    return () => {
      if (tempImage && tempImage.startsWith('blob:')) {
        URL.revokeObjectURL(tempImage);
      }
    };
  }, [tempImage]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Image size should be less than 10MB');
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      setTempImage(objectUrl);
      setShowCropper(true);
      setError('');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Camera not available. Please open at http://localhost:3000/ or upload a photo.');
      return;
    }
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      setStream(mediaStream);
      setShowCamera(true);
      setError('');
    } catch (err: any) {
      console.error(err);
      if (err.name === 'NotAllowedError') {
        setError('Camera permission denied. Please allow camera access in browser settings.');
      } else if (err.name === 'NotFoundError') {
        setError('No camera found. Please upload a photo instead.');
      } else {
        setError('Unable to access camera. Please upload a photo instead.');
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setShowCamera(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setTempImage(dataUrl);
        stopCamera();
        setShowCropper(true);
      }
    }
  };

  useEffect(() => {
    if (showCamera && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [showCamera, stream]);

  // --- Cropper Logic (UNCHANGED LOGIC) ---

  useEffect(() => {
    if (showCropper && cropperImageRef.current) {
      const timer = setTimeout(() => {
        const newCropper = new (window as any).Cropper(cropperImageRef.current, {
          aspectRatio: 1,
          viewMode: 1,
          dragMode: 'move',
          autoCropArea: 0.8,
          guides: true,
          center: true,
          highlight: false,
          background: false,
          modal: true,
          cropBoxMovable: true,
          cropBoxResizable: true,
          toggleDragModeOnDblclick: false,
        });
        setCropper(newCropper);
      }, 10);
      return () => clearTimeout(timer);
    }
    return () => {
      if (cropper) {
        cropper.destroy();
        setCropper(null);
      }
    };
  }, [showCropper]);

  const saveCrop = () => {
    if (cropper) {
      const canvas = cropper.getCroppedCanvas({
        width: 1080,
        height: 1080,
        fillColor: '#fff',
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });
      const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.95);
      setUserData({ ...userData, photo: croppedDataUrl });
      setShowCropper(false);
      setTempImage(null);
    }
  };

  const cancelCrop = () => {
    setShowCropper(false);
    setTempImage(null);
  };

  // --- Form Validation ---

  const isFormValid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return (
      userData.fullName.trim().length > 2 &&
      emailRegex.test(userData.email.trim()) &&
      userData.phone.trim().length >= 10
    );
  };

  const handleContinue = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (isFormValid()) {
      setError('');
      onContinue();
    } else {
      if (userData.fullName.trim().length <= 2) {
        setError('Please enter your full name (at least 3 characters).');
      } else if (!emailRegex.test(userData.email.trim())) {
        setError('Please enter a valid email address (e.g. name@example.com).');
      } else if (userData.phone.trim().length < 10) {
        setError('Please enter a valid 10-digit phone number.');
      } else {
        setError('Please fill all required fields to continue.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-forest-night pt-20 pb-12 px-4 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Architectural Frame */}
      <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

      <div className="w-full max-w-md relative z-10">

        {/* Card */}
        <div className="bg-forest-card rounded-sm shadow-2xl p-8 relative border border-white/5">

          {/* Back button */}
          <button
            onClick={onBack}
            className="absolute top-6 left-6 text-gold-soft/40 hover:text-gold-primary transition-all font-sans text-xs uppercase tracking-widest font-medium"
          >
            ← Back
          </button>

          {/* Header */}
          <div className="text-center mb-10 mt-4">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="bg-gold-primary/10 text-gold-primary text-[10px] font-sans font-medium tracking-[0.3em] uppercase px-4 py-1.5 rounded-sm border border-gold-primary/20">
                Guardian Mission
              </span>
            </div>

            <h2 className="text-3xl font-display font-medium text-gold-header">Enter Details</h2>
          </div>

          <div className="flex flex-col gap-8">

            {/* Photo Section */}
            <div className="flex flex-col items-center">
              <div
                className="relative w-28 h-28 mb-6 group cursor-pointer"
                onClick={() => {
                  if (userData.photo) {
                    setTempImage(userData.photo);
                    setShowCropper(true);
                  } else {
                    fileInputRef.current?.click();
                  }
                }}
              >
                <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 border-2 ${userData.photo ? 'border-gold-primary shadow-[0_0_20px_rgba(194,161,74,0.2)]' : 'border-white/5 bg-forest-alt'}`}>
                  {userData.photo ? (
                    <img src={userData.photo} className="w-full h-full object-cover" alt="Profile" />
                  ) : (
                    <Camera className="text-gold-primary/20" size={36} strokeWidth={1} />
                  )}
                </div>
                <div className="absolute bottom-1 right-1 w-8 h-8 bg-gold-primary rounded-full flex items-center justify-center border-[3px] border-forest-card shadow-lg transition-transform group-hover:scale-110">
                  <Pencil size={12} className="text-forest-night" />
                </div>
              </div>

              <div className="flex items-center gap-6 text-[10px] font-medium tracking-[0.2em] text-gold-primary uppercase">
                <button onClick={() => fileInputRef.current?.click()} className="hover:text-gold-soft transition-colors">
                  Upload Photo
                </button>
                <span className="text-white/10 font-light">|</span>
                <button onClick={startCamera} className="hover:text-gold-soft transition-colors">
                  Use Camera
                </button>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            {/* Inputs */}
            <div className="space-y-6">

              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-medium text-gold-soft/40 uppercase tracking-[0.2em] mb-2.5 ml-1">
                  Full Name <span className="text-gold-primary">*</span>
                </label>
                <input
                  type="text"
                  value={userData.fullName}
                  onChange={(e) => {
                    setUserData({ ...userData, fullName: e.target.value });
                    if (error && e.target.value.trim().length > 2) setError('');
                  }}
                  placeholder="Ram Kumar"
                  className="w-full bg-forest-alt border border-white/5 rounded-sm px-5 py-4 text-gold-header placeholder-white/10 focus:bg-forest-alt/60 focus:ring-1 focus:ring-gold-primary/30 focus:border-gold-primary/50 outline-none transition-all font-serif italic text-lg"
                />
              </div>

              {/* WhatsApp */}
              <div>
                <label className="block text-[10px] font-medium text-gold-soft/40 uppercase tracking-[0.2em] mb-2.5 ml-1">
                  WhatsApp <span className="text-gold-primary">*</span>
                </label>
                <div className="flex bg-forest-alt border border-white/5 rounded-sm overflow-hidden focus-within:ring-1 focus-within:ring-gold-primary/30 focus-within:border-gold-primary/50 transition-all font-serif">
                  <div className="bg-forest-night/40 px-3 flex items-center text-gold-soft/60 border-r border-white/5 min-w-[100px] justify-center relative">
                    <select
                      className="bg-transparent outline-none appearance-none cursor-pointer w-full text-center py-4 pl-2 pr-6 z-10 text-sm font-sans font-medium"
                      value={userData.countryCode}
                      onChange={(e) => setUserData({ ...userData, countryCode: e.target.value })}
                    >
                      {COUNTRY_CODES.map((country, index) => (
                        <option key={`${country.code}-${index}`} value={country.code} className="bg-forest-card text-gold-header">
                          {country.name} ({country.code})
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="text-gold-primary/40 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                  </div>
                  <input
                    type="tel"
                    value={userData.phone}
                    onChange={(e) => {
                      setUserData({ ...userData, phone: e.target.value.replace(/\D/g, '') });
                      if (error && e.target.value.replace(/\D/g, '').length >= 10) setError('');
                    }}
                    placeholder="98765 43210"
                    className="flex-1 bg-transparent border-none px-5 py-4 text-gold-header placeholder-white/10 outline-none italic text-lg"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-medium text-gold-soft/40 uppercase tracking-[0.2em] mb-2.5 ml-1">
                  Email <span className="text-gold-primary">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => {
                      setUserData({ ...userData, email: e.target.value });
                      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                      if (error && emailRegex.test(e.target.value)) setError('');
                    }}
                    placeholder="name@example.com"
                    className="w-full bg-forest-alt border border-white/5 rounded-sm px-5 py-4 pr-12 text-gold-header placeholder-white/10 focus:bg-forest-alt/60 focus:ring-1 focus:ring-gold-primary/30 focus:border-gold-primary/50 outline-none transition-all font-serif italic text-lg"
                  />
                  <Mail className="absolute right-5 top-1/2 -translate-y-1/2 text-gold-primary/20 pointer-events-none" size={18} />
                </div>
              </div>
            </div>

            {/* Opt-in */}
            <div className="flex items-start gap-3 px-1">
              <input
                id="optIn"
                type="checkbox"
                checked={userData.optIn !== false}
                onChange={(e) => setUserData({ ...userData, optIn: e.target.checked })}
                className="mt-1 w-4 h-4 rounded cursor-pointer accent-gold-primary bg-forest-alt border-white/10"
              />
              <label htmlFor="optIn" className="text-xs text-gold-soft/40 cursor-pointer leading-relaxed font-sans font-medium uppercase tracking-wide">
                I agree to the preservation of Indian Star Tortoises and conservation updates.
              </label>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-900/10 border border-red-900/20 text-red-400 text-[10px] font-medium uppercase tracking-widest p-4 rounded-sm flex items-start gap-3" role="alert">
                <X size={14} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Continue Button */}
            <button
              onClick={handleContinue}
              className={`w-full py-4 rounded-sm font-display font-medium text-lg flex items-center justify-center gap-3 transition-all duration-500 ${isFormValid()
                ? 'bg-gold-primary text-forest-night hover:bg-gold-soft hover:shadow-[0_10px_30px_rgba(194,161,74,0.2)] hover:-translate-y-1'
                : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
            >
              Start Quiz <ChevronRight size={20} />
            </button>

          </div>
        </div>
      </div>

      {/* CAMERA MODAL */}
      {showCamera && (
        <div className="fixed inset-0 z-[100] bg-forest-night/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-forest-alt rounded-sm overflow-hidden aspect-[3/4] md:aspect-video flex items-center justify-center border border-white/10 shadow-2xl">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover transform scale-x-[-1]"
            />
            <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5" />
            <div className="absolute bottom-8 w-full flex items-center justify-center gap-10">
              <button
                onClick={stopCamera}
                className="w-14 h-14 rounded-full bg-forest-night text-gold-header flex items-center justify-center hover:bg-forest-card transition-colors border border-white/10"
              >
                <X size={24} />
              </button>
              <button
                onClick={capturePhoto}
                className="w-20 h-20 rounded-full bg-gold-primary flex items-center justify-center hover:scale-105 transition-transform shadow-2xl shadow-gold-primary/20"
              >
                <div className="w-12 h-12 rounded-full border-4 border-forest-night/30" />
              </button>
              <div className="w-14" />
            </div>
          </div>
          <p className="text-gold-soft/60 mt-6 text-xs font-medium uppercase tracking-[0.2em]">Center yourself within the wild</p>
        </div>
      )}

      {/* CROPPER MODAL */}
      {showCropper && tempImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest-night/90 backdrop-blur-md">
          <div className="bg-forest-card rounded-sm shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh] border border-white/10">
            <div className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-forest-card">
              <div className="flex items-center gap-3">
                <Crop size={20} className="text-gold-primary" />
                <h3 className="font-display font-medium text-xl text-gold-header">Align Profile</h3>
              </div>
              <button onClick={cancelCrop} className="text-gold-soft/40 hover:text-gold-primary transition-colors">
                <X size={28} />
              </button>
            </div>
            <div className="relative flex-1 bg-forest-night overflow-hidden min-h-[300px]">
              <img
                ref={cropperImageRef}
                src={tempImage}
                alt="Crop Preview"
                className="max-w-full opacity-0"
              />
            </div>
            <div className="px-8 py-5 border-t border-white/5 bg-forest-card flex justify-end gap-5">
              <button
                onClick={cancelCrop}
                className="px-8 py-3 font-sans text-xs font-medium uppercase tracking-widest text-gold-soft/40 hover:text-gold-primary transition-colors"
              >
                Discard
              </button>
              <button
                onClick={saveCrop}
                className="px-10 py-3 bg-gold-primary hover:bg-gold-soft text-forest-night font-display font-medium rounded-sm transition-all shadow-xl shadow-gold-primary/10 active:scale-95"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};