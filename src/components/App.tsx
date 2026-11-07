import React, { ChangeEvent, FormEvent, useState } from 'react';

import { ThemeProvider } from '../theme/ThemeContext';
import { Header } from './Header/Header';
import { Input } from './Input/Input';
import { InputPassword } from './InputPassword/InputPassword';
import { Button, ButtonType } from './Button/Button';
import { generateHash } from '../services/generateHash';
import { InputReadonly } from './InputReadonly/InputReadonly';
import { Footer } from './Footer/Footer';
import styles from './App.module.scss';

export const App: React.FC = () => {
    const [formData, setFormData] = useState({
        salt: '',
        userName: '',
        password: '',
        generatedHash: '',
    });
    const [statusMessage, setStatusMessage] = useState('');
    const [statusIsError, setStatusIsError] = useState(false);

    const showStatus = (message: string, isError = false) => {
        setStatusMessage(message);
        setStatusIsError(isError);
    };

    // Handle input change
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle form submit
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const { userName, password, salt } = formData;

        if (!userName || !password || !salt) {
            showStatus('Please fill in all fields.', true);
            return;
        }

        const hash = generateHash(userName, password, salt);
        setFormData((prevData) => ({
            ...prevData,
            generatedHash: hash,
        }));
        showStatus('Hash generated successfully!');
    };

    const { salt, userName, password, generatedHash } = formData;

    return (
        <ThemeProvider>
            <Header />
            <main className={styles.page}>
                <div className={styles.container}>
                    <div className={styles.pageHeader}>
                        <h1>Password Hash Generator</h1>
                        <p className={styles.description}>
                            Generate a password hash for your phpMyFAQ installation. Enter the salt from your
                            configuration, the username and the new password. Everything is calculated in your browser,
                            nothing is sent to a server.
                        </p>
                    </div>

                    <form className={styles.card} onSubmit={handleSubmit}>
                        <Input
                            label="Your phpMyFAQ Salt"
                            onChange={handleInputChange}
                            value={salt}
                            name="salt"
                            required
                        />
                        <Input
                            label="Your Username"
                            onChange={handleInputChange}
                            value={userName}
                            name="userName"
                            required
                        />
                        <InputPassword
                            label="New Password"
                            onChange={handleInputChange}
                            value={password}
                            name="password"
                            required
                        />
                        <div className={styles.actions}>
                            <Button type={ButtonType.SUBMIT}>Generate hash!</Button>
                        </div>

                        <p
                            role="status"
                            aria-live="polite"
                            className={`${styles.status} ${statusIsError ? styles.statusError : ''}`}
                        >
                            {statusMessage}
                        </p>

                        {generatedHash && (
                            <div className={styles.result}>
                                <InputReadonly label="Generated Hash" value={generatedHash} />
                                <div className={styles.actions}>
                                    <Button
                                        type={ButtonType.BUTTON}
                                        onClick={async () => {
                                            await navigator.clipboard.writeText(generatedHash);
                                            showStatus('Generated hash successfully copied to clipboard!');
                                        }}
                                    >
                                        Copy to clipboard
                                    </Button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </main>
            <Footer />
        </ThemeProvider>
    );
};
