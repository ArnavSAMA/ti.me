'use client';
import React, { useState } from 'react';

interface CapsuleLocationFormData {
  location: string;
}

export default function CreateCapsuleForm() {
  const [formData, setFormData] = useState<CapsuleLocationFormData>({
    location: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <input
      type="text"
      name="location"
      placeholder="Add your location"
      className="bg-gray-700 text-white rounded p-2"
      value={formData.location}
      onChange={handleChange}
    />
  );
}