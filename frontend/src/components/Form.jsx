import React, { useState, useEffect } from 'react';

export default function StudentRegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    state: '',
    category: '',
    field: '',
    exam: '',
    course: '',
    score: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 
    'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 
    'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
    'Lakshadweep', 'Puducherry'
  ];

  const categories = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'];
  
  const fields = ['Engineering', 'Medical', 'Commerce', 'Arts', 'Science', 'Management', 'Law', 'Other'];
  
  // Field-specific exam options
  const examsByField = {
    'Engineering': ['JEE Main', 'JEE Advanced', 'GATE', 'BITSAT', 'VITEEE', 'MET', 'SRMJEEE', 'Other'],
    'Medical': ['NEET', 'AIIMS', 'JIPMER', 'PGIMER', 'COMEDK UGET', 'NEET PG', 'Other'],
    'Commerce': ['CA Foundation', 'CS Foundation', 'CMA Foundation', 'CUET', 'Other'],
    'Arts': ['CUET', 'CLAT', 'TISS BAT', 'DU JAT', 'Other'],
    'Science': ['CUET', 'IIT JAM', 'NEST', 'IISER', 'NISER', 'Other'],
    'MBA': ['CAT', 'XAT', 'IIFT', 'NMAT', 'GMAT', 'SNAP', 'MAH CET', 'MAT', 'KMAT','TANCET MBA','TSICET','IBSAT','UPCET'],
    'Law': ['CLAT', 'AILET', 'LSAT', 'DU LLB', 'Other'],
    'Other': ['Other']
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let updatedFormData = {
      ...formData,
      [name]: value
    };
    
    // Clear exam selection if field changes
    if (name === 'field') {
      updatedFormData.exam = '';
    }
    
    setFormData(updatedFormData);
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Please select gender';
    }
    
    if (!formData.state) {
      newErrors.state = 'Please select state';
    }
    
    if (!formData.category) {
      newErrors.category = 'Please select category';
    }
    
    if (!formData.field) {
      newErrors.field = 'Please select field';
    }
    
    if (!formData.exam) {
      newErrors.exam = 'Please select exam';
    }
    
    if (!formData.course) {
      newErrors.course = 'Course is required';
    }
    
    if (!formData.score.trim()) {
      newErrors.score = 'Score is required';
    } else if (isNaN(formData.score) || Number(formData.score) < 0) {
      newErrors.score = 'Please enter a valid score';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    
    if (validateForm()) {
      console.log('Form submitted:', formData);
      setSubmitted(true);
    } else {
      console.log('Form has errors');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      gender: '',
      state: '',
      category: '',
      field: '',
      exam: '',
      course: '',
      score: ''
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-2xl mx-auto my-8 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Find Your Preferences</h2>
      
      {submitted ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <h3 className="font-bold text-lg mb-2">Registration Successful!</h3>
          <p>Thank you for submitting your information.</p>
          <div className="mt-4 bg-white p-4 rounded border border-gray-200">
            <h4 className="font-semibold mb-2">Submitted Information:</h4>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Gender:</strong> {formData.gender}</p>
            <p><strong>State:</strong> {formData.state}</p>
            <p><strong>Category:</strong> {formData.category}</p>
            <p><strong>Field:</strong> {formData.field}</p>
            <p><strong>Exam:</strong> {formData.exam}</p>
            <p><strong>Course:</strong> {formData.course}</p>
            <p><strong>Score:</strong> {formData.score}</p>
          </div>
          <button 
            onClick={handleReset}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Gender Field */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Male</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Female</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="Other"
                    checked={formData.gender === "Other"}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Other</span>
                </label>
              </div>
              {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
            </div>

            {/* State Field */}
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">Domicile State</label>
              <select
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select State</option>
                {states.map((state, index) => (
                  <option key={index} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
            </div>

            {/* Category Field */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.category ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select Category</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>{category}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>

            {/* Field of Study */}
            <div>
              <label htmlFor="field" className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
              <select
                id="field"
                name="field"
                value={formData.field}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.field ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select Field</option>
                {fields.map((field, index) => (
                  <option key={index} value={field}>{field}</option>
                ))}
              </select>
              {errors.field && <p className="text-red-500 text-xs mt-1">{errors.field}</p>}
            </div>

            {/* Exam Field */}
            <div>
              <label htmlFor="exam" className="block text-sm font-medium text-gray-700 mb-1">Exam</label>
              <select
                id="exam"
                name="exam"
                value={formData.exam}
                onChange={handleChange}
                disabled={!formData.field}
                className={`w-full px-3 py-2 border rounded-md ${errors.exam ? 'border-red-500' : formData.field ? 'border-gray-300' : 'bg-gray-100 border-gray-300'}`}
              >
                <option value="">{formData.field ? 'Select Exam' : 'Please select a field first'}</option>
                {formData.field && examsByField[formData.field]?.map((exam, index) => (
                  <option key={index} value={exam}>{exam}</option>
                ))}
              </select>
              {errors.exam && <p className="text-red-500 text-xs mt-1">{errors.exam}</p>}
              {!formData.field && !errors.exam && (
                <p className="text-blue-500 text-xs mt-1">Select a field to see available exams</p>
              )}
            </div>

            {/* Course Field */}
            <div>
              <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <input
                type="text"
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.course ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter course name"
              />
              {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course}</p>}
            </div>

            {/* Score Field */}
            <div>
              <label htmlFor="score" className="block text-sm font-medium text-gray-700 mb-1">Score</label>
              <input
                type="text"
                id="score"
                name="score"
                value={formData.score}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md ${errors.score ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter your score"
              />
              {errors.score && <p className="text-red-500 text-xs mt-1">{errors.score}</p>}
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}