import React, { useState } from 'react';
import {
  FormContainer,
  FormTitle,
  BoldText,
  FormElement,
  FormGroup,
  StyledInput
} from './style';
import { Button, ButtonVariant } from '../form';

const ResumeForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Xử lý logic gửi form
    console.log('Form submitted:', formData);
  };

  return (
    <FormContainer>
      <FormTitle>
        <p>
          Tạo hồ sơ ngay tiếp cận hơn <BoldText>1000+</BoldText>
        </p>
        <p>
          <BoldText>doanh nghiệp</BoldText> chất lượng!
        </p>
      </FormTitle>

      <FormElement onSubmit={handleSubmit}>
        <FormGroup>
          <StyledInput
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Nhập họ tên"
            required
          />
        </FormGroup>

        <FormGroup>
          <StyledInput
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Số điện thoại"
            required
          />
        </FormGroup>

        <FormGroup>
          <StyledInput
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
        </FormGroup>

        <Button variant={ButtonVariant.solidGreen}>
          {/* <img alt="" src="/icons/locked-white.svg" width={20} height={20} /> */}
          <span>Tạo hồ sơ miễn phí</span>
        </Button>
      </FormElement>
    </FormContainer>
  );
};

export default ResumeForm;
