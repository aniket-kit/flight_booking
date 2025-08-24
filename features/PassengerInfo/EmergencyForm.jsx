import { useEffect, useState } from "react";
import TextField from "@/shared/ui/Input/TextField";

export const EmergencyForm = ({ getValues }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Pass updated values to parent on change
  useEffect(() => {
    getValues(formData);
  }, [formData, getValues]);

  return (
    <form>
      <h4 className="text-gray-600 mb-4">Emergency contact information</h4>
      <div className="grid grid-cols-2 gap-5">
        <TextField
          placeholder="First Name"
          required
          id="emergency-firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Last Name"
          required
          id="emergency-lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Email"
          required
          id="emergency-email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Phone"
          required
          id="emergency-phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          autoComplete="on"
        />
      </div>
    </form>
  );
};
