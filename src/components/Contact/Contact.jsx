import React, { useState } from 'react'

// Web3Forms delivers submissions to the email the access key was created with.
// Get a key at https://web3forms.com and set VITE_WEB3FORMS_KEY in .env.local (and in Vercel).
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

// Stricter than the browser's own email check, which accepts addresses like "a@b"
const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

const validate = ({ name, email, message }) => {
    const errors = {};
    if (!name.trim()) errors.name = 'Please enter your name';
    if (!email.trim()) errors.email = 'Please enter your email address';
    else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'Please enter a valid email address, e.g. name@example.com';
    if (!message.trim()) errors.message = 'Please enter a message';
    return errors;
};

const EMPTY = { name: '', email: '', message: '' };

const Contact = () => {
    const [values, setValues] = useState(EMPTY);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [attempted, setAttempted] = useState(false); // errors only show after the first click on Send
    const [emailTouched, setEmailTouched] = useState(false);

    const errors = validate(values);
    const showError = (field) =>
        errors[field] && (attempted || (field === 'email' && emailTouched && values.email.trim() !== ''));

    const handleChange = (event) => {
        setValues({ ...values, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;
        setAttempted(true);

        const invalidFields = Object.keys(errors);
        if (invalidFields.length > 0) {
            form.elements[invalidFields[0]].focus();
            return;
        }

        const data = new FormData(form);
        data.append('access_key', ACCESS_KEY);
        data.append('subject', `Portfolio enquiry from ${values.name.trim()}`);
        data.append('from_name', 'Portfolio contact form');

        setStatus('sending');
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: data,
            });
            const result = await response.json();
            if (!result.success) throw new Error(result.message);
            setValues(EMPTY);
            setAttempted(false);
            setEmailTouched(false);
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    const fieldProps = (field) => ({
        name: field,
        value: values[field],
        onChange: handleChange,
        'aria-invalid': Boolean(showError(field)),
        'aria-describedby': `${field}-error`,
    });

    const errorText = (field) => (
        <small id={`${field}-error`} className="contact-form__error">
            {showError(field) && errors[field]}
        </small>
    );

    return (
        <>
            <section id="contact">
                <div className="d-flex flex-column">
                    <div className="section-heading">
                        <h2>
                            Get in touch
                        </h2>
                    </div>
                    <div className='content-section d-flex flex-column g-2'>
                        <p>
                            Have a project in mind, a question, or just want to say hello? Send me a message below
                            and I'll get back to you as soon as I can.
                        </p>

                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="contact-form__row">
                                <label className="contact-form__field">
                                    <span>Name</span>
                                    <input type="text" autoComplete="name" required {...fieldProps('name')} />
                                    {errorText('name')}
                                </label>
                                <label className="contact-form__field">
                                    <span>Email</span>
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        required
                                        onBlur={() => setEmailTouched(true)}
                                        {...fieldProps('email')}
                                    />
                                    {errorText('email')}
                                </label>
                            </div>
                            <label className="contact-form__field">
                                <span>Message</span>
                                <textarea rows="6" required {...fieldProps('message')} />
                                {errorText('message')}
                            </label>

                            {/* Honeypot: hidden from people, bots fill it in and Web3Forms discards the submission */}
                            <input type="checkbox" name="botcheck" className="d-none" tabIndex="-1" autoComplete="off" />

                            <div className="contact-form__footer">
                                <p className="contact-form__status" role="status" aria-live="polite">
                                    {status === 'sent' && "Thanks! Your message is on its way, I'll be in touch soon."}
                                    {status === 'error' && 'Something went wrong. Please try again, or email me directly below.'}
                                </p>
                                <button
                                    type="submit"
                                    className="btn-accent contact-form__submit"
                                    disabled={status === 'sending'}
                                    aria-busy={status === 'sending'}
                                >
                                    {status === 'sending' ? 'Sending…' : 'Send message'}
                                </button>
                            </div>
                        </form>

                        <p className="contact-form__alt">Prefer email? Message me here:</p>
                        <div className='d-flex g-3 align-items-center'>
                            <i className="fa-solid fa-envelope fs-5 accent-icon"></i>
                            <a href="mailto:manelglucas@gmail.com" className="fs-5 email">manelglucas@gmail.com</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact
