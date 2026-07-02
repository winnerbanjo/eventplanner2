import { portfolioEvents, testimonials, brandInfo, bookingPolicies, juicesMenu } from './data';

// Initial check and setup of LocalStorage
const INIT_PORTFOLIO_KEY = "riam_events_portfolio_v2";
const INIT_TESTIMONIALS_KEY = "riam_events_testimonials_v2";
const INIT_INQUIRIES_KEY = "riam_events_inquiries_v2";
const INIT_CONTACT_KEY = "riam_events_contact_v2";
const INIT_POLICIES_KEY = "riam_events_policies_v2";
const INIT_JUICES_KEY = "riam_events_juices_v2";

export const initializeDB = () => {
  if (!localStorage.getItem(INIT_PORTFOLIO_KEY)) {
    localStorage.setItem(INIT_PORTFOLIO_KEY, JSON.stringify(portfolioEvents));
  }
  if (!localStorage.getItem(INIT_TESTIMONIALS_KEY)) {
    localStorage.setItem(INIT_TESTIMONIALS_KEY, JSON.stringify(testimonials));
  }
  if (!localStorage.getItem(INIT_INQUIRIES_KEY)) {
    localStorage.setItem(INIT_INQUIRIES_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(INIT_CONTACT_KEY)) {
    localStorage.setItem(INIT_CONTACT_KEY, JSON.stringify(brandInfo));
  }
  if (!localStorage.getItem(INIT_POLICIES_KEY)) {
    localStorage.setItem(INIT_POLICIES_KEY, JSON.stringify(bookingPolicies));
  }
  if (!localStorage.getItem(INIT_JUICES_KEY)) {
    localStorage.setItem(INIT_JUICES_KEY, JSON.stringify(juicesMenu));
  }
};

// Portfolio Methods
export const getPortfolio = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_PORTFOLIO_KEY));
};

export const addEvent = (event) => {
  initializeDB();
  const list = getPortfolio();
  const id = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const newEvent = { ...event, id };
  list.unshift(newEvent);
  localStorage.setItem(INIT_PORTFOLIO_KEY, JSON.stringify(list));
  return newEvent;
};

export const deleteEvent = (id) => {
  initializeDB();
  const list = getPortfolio();
  const filtered = list.filter(item => item.id !== id);
  localStorage.setItem(INIT_PORTFOLIO_KEY, JSON.stringify(filtered));
};

// Testimonials Methods
export const getTestimonials = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_TESTIMONIALS_KEY));
};

export const addTestimonial = (testimonial) => {
  initializeDB();
  const list = getTestimonials();
  const newTestimonial = { 
    ...testimonial, 
    id: 't_' + Date.now() 
  };
  list.unshift(newTestimonial);
  localStorage.setItem(INIT_TESTIMONIALS_KEY, JSON.stringify(list));
  return newTestimonial;
};

export const deleteTestimonial = (id) => {
  initializeDB();
  const list = getTestimonials();
  const filtered = list.filter(item => item.id !== id);
  localStorage.setItem(INIT_TESTIMONIALS_KEY, JSON.stringify(filtered));
};

// Inquiries / Leads Methods
export const getInquiries = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_INQUIRIES_KEY));
};

export const addInquiry = (inquiry) => {
  initializeDB();
  const list = getInquiries();
  const newInquiry = {
    ...inquiry,
    id: 'inq_' + Date.now(),
    status: 'Pending', // default status
    dateCreated: new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  };
  list.unshift(newInquiry);
  localStorage.setItem(INIT_INQUIRIES_KEY, JSON.stringify(list));
  return newInquiry;
};

export const updateInquiryStatus = (id, status) => {
  initializeDB();
  const list = getInquiries();
  const index = list.findIndex(item => item.id === id);
  if (index !== -1) {
    list[index].status = status;
    localStorage.setItem(INIT_INQUIRIES_KEY, JSON.stringify(list));
  }
};

export const deleteInquiry = (id) => {
  initializeDB();
  const list = getInquiries();
  const filtered = list.filter(item => item.id !== id);
  localStorage.setItem(INIT_INQUIRIES_KEY, JSON.stringify(filtered));
};

// Contact details Methods
export const getContactInfo = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_CONTACT_KEY));
};

export const updateContactInfo = (info) => {
  initializeDB();
  const current = getContactInfo();
  const updated = { ...current, ...info };
  localStorage.setItem(INIT_CONTACT_KEY, JSON.stringify(updated));
  return updated;
};

// Policies Methods
export const getPolicies = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_POLICIES_KEY));
};

export const updatePolicies = (policiesList) => {
  initializeDB();
  localStorage.setItem(INIT_POLICIES_KEY, JSON.stringify(policiesList));
};

// Juices Methods
export const getJuices = () => {
  initializeDB();
  return JSON.parse(localStorage.getItem(INIT_JUICES_KEY));
};

export const addJuice = (juice) => {
  initializeDB();
  const list = getJuices();
  list.push(juice);
  localStorage.setItem(INIT_JUICES_KEY, JSON.stringify(list));
  return juice;
};

export const deleteJuice = (name) => {
  initializeDB();
  const list = getJuices();
  const filtered = list.filter(item => item.name !== name);
  localStorage.setItem(INIT_JUICES_KEY, JSON.stringify(filtered));
};
