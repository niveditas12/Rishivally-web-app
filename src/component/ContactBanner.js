import React, { useEffect, useState } from 'react';
import contactImage from '../../src/img/logoupdated.png';
import { getHomePageData, createEnquiry } from '../API/Api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from "react-router-dom";

const ContactBanner = () => {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: ''
  });

  useEffect(() => {
    const fetchContactPageData = async () => {
      try {
        const data = await getHomePageData('contact_page');
        setContactData(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching contact page data:", error);
        setLoading(false);
      }
    };

    fetchContactPageData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({
      loading: true,
      success: false,
      error: false,
      message: ''
    });

    try {
      await createEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message
      });

      setSubmitStatus({
        loading: false,
        success: true,
        error: false,
        message: ''
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });

      toast.success('Your message has been sent successfully!');

      setTimeout(() => {
        setSubmitStatus(prev => ({ ...prev, success: false }));
      }, 5000);

    } catch (error) {
      console.error("Error submitting enquiry:", error);
      setSubmitStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Failed to send message. Please try again later.'
      });
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!contactData) return <div>No contact data available.</div>;

  const jsonData = contactData?.json;

  return (
    <>
      <header className="page">
        <div className="page_main container-fluid">
          <div className="container">
            <h1 className="page_header">{jsonData?.top_banner?.title}</h1>
          </div>
        </div>
        <div className="container contact-hamburg">
          <ul className="page_breadcrumbs d-flex flex-wrap">
            <li className="page_breadcrumbs-item">
              <Link className="link" to="/">Home</Link>
            </li>
            <li className="page_breadcrumbs-item current">
              <span>Contacts</span>
            </li>
          </ul>
        </div>
      </header>

      <div className="contacts-section contact-top">
        <div className="container">
          <div className="row">
            <div className="contacts_info col-12 col-lg-6 col-xl-auto flex-xl-grow-1">
              <h2 className="section-heading">Get in Touch</h2>

              <ul className="contacts_info-list">
                <li className="contacts_info-list_item d-flex flex-column flex-sm-row align-items-left align-items-c">

                  <span className="icon d-flex justify-content-center align-items-center">
                    <i className="icon-location"></i>
                  </span>
                  <div className="main d-flex flex-column p-contact-top" style={{ color: 'white' }}>
                    <span>
                      {jsonData?.get_in_touch_section?.address.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                </li>
                <li className="contacts_info-list_item d-flex flex-column flex-sm-row align-items-left align-items-c">
                  <span className="icon d-flex justify-content-center align-items-center">
                    <i className="icon-call"></i>
                  </span>
                  <div className="main d-flex flex-column" style={{ color: 'white' }}>
                    <a className="link" href={`tel:${jsonData?.get_in_touch_section?.phone_number}`}>
                      {jsonData?.get_in_touch_section?.phone_number}
                    </a>
                    {jsonData?.get_in_touch_section?.secondry_phone_number && (
                      <a className="link" href={`tel:${jsonData?.get_in_touch_section?.secondry_phone_number}`}>
                        {/* {jsonData?.get_in_touch_section?.secondry_phone_number} */}
                      </a>
                    )}
                  </div>
                </li>
                <li className="contacts_info-list_item d-flex flex-column flex-sm-row align-items-left align-items-c">
                  <span className="icon d-flex justify-content-center align-items-center">
                    <i className="icon-envelope_open"></i>
                  </span>
                  <div className="main d-flex flex-column" style={{ color: 'white' }}>
                    <a className="link" href={`mailto:${jsonData?.get_in_touch_section?.email}`}>
                      {jsonData?.get_in_touch_section?.email}
                    </a>
                    {jsonData?.get_in_touch_section?.secondry_email && (
                      <a className="link" href={`mailto:${jsonData?.get_in_touch_section?.secondry_email}`}>
                        {jsonData?.get_in_touch_section?.secondry_email}
                      </a>
                    )}
                  </div>
                </li>
              </ul>
            </div>

            <div className="col-md-6">
              <div className="contacts-image img-con d-none d-md-flex justify-content-center">
                <img
                  src={contactData?.data?.json?.top_banner?.right_side_image || contactImage}
                  alt="Contact us"
                  className="img-fluid rounded"
                />
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className='contact-section contact-top'>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="customer-support">
                <h2>Customer Support</h2>
                <p className='p-contact-top' style={{ color: 'white' }}>
                  {jsonData?.customer_support?.description}
                </p>
                <div className="support-details p-contact-top">
                  <h2>Support Hours</h2>
                  <p className='p-contact-top' style={{ color: 'white' }}>
                    {jsonData?.customer_support?.support_hours}
                  </p>
                </div>
                <h2 className='p-contact-top'>Wholesale & Business Enquiries</h2>
                <p className='p-contact-top en_top' style={{ color: 'white' }}>
                  {jsonData?.customer_support?.wholesale_business_inquiries}
                </p>
                <button className="promo_btn btns hero_content-btn hero_content_mobile enquiry_top">
                  <span className="icon d-flex justify-content-center align-items-center">
                    <i className="icon-call"></i>
                  </span>   <a href={`tel:${jsonData?.get_in_touch_section?.secondry_phone_number}`}>
                    {jsonData?.get_in_touch_section?.secondry_phone_number}
                  </a>
                </button>
              </div>
            </div>

            <div className="col-md-6">
              <div className="contacts_form">
                <div className="contacts_form-header">
                  <h2 className="contacts_form-header_title">Have any Questions?</h2>

                </div>
                <form
                  className="contacts_form-form d-flex flex-column"
                  onSubmit={handleSubmit}
                >
                  <label className="contacts_form-form_label" htmlFor="contactsName">Your Name</label>
                  <input
                    className="contacts_form-form_field field required"
                    type="text"
                    name="name"
                    id="contactsName"
                    placeholder="Your name"
                    style={{ border: "1px solid gray" }}
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <label className="contacts_form-form_label" htmlFor="contactsEmail">Your Email</label>
                  <input
                    className="contacts_form-form_field field required"
                    type="email"
                    name="email"
                    id="contactsEmail"
                    placeholder="you@example.com"
                    style={{ border: "1px solid gray" }}
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <label className="contacts_form-form_label" htmlFor="contactsPhone">Phone</label>
                  <input
                    className="contacts_form-form_field field required"
                    type="tel"
                    name="phone"
                    id="contactsPhone"
                    placeholder="Your phone number (10 digits)"
                    style={{ border: "1px solid gray" }}
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData(prev => ({ ...prev, phone: value }));
                    }}
                    pattern="[0-9]{10}"
                    title="Please enter a 10-digit phone number"
                    required
                  />
                  {formData.phone.length !== 10 && formData.phone.length > 0 && (
                    <p className="text-danger-small">Phone number must be 10 digits</p>
                  )}

                  <label className="contacts_form-form_label" htmlFor="contactsSubject">Subject</label>
                  <input
                    className="contacts_form-form_field field required"
                    type="text"
                    name="subject"
                    id="contactsSubject"
                    placeholder="Subject"
                    style={{ border: "1px solid gray" }}
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />

                  <label className="contacts_form-form_label" htmlFor="contactsMessage">Message</label>
                  <textarea
                    className="contacts_form-form_field field required"
                    name="message"
                    id="contactsMessage"
                    placeholder="Type Your Message"
                    style={{ border: "1px solid gray" }}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                  <button
                    className="contacts_form-form_btn btn"
                    type="submit"
                    disabled={submitStatus.loading}
                  >
                    {submitStatus.loading ? 'Sending...' : 'Send a Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactBanner;