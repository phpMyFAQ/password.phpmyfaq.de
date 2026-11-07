import React, { ChangeEvent } from 'react';
import styles from './FormField.module.scss';

interface InputProps {
    label: string;
    value: string;
    name: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, value, name, onChange, required }) => {
    return (
        <div className={styles.field}>
            <label className={styles.label} htmlFor={name}>
                {label}
            </label>
            <input
                id={name}
                className={styles.input}
                type="text"
                name={name}
                value={value}
                onChange={onChange}
                required={required}
            />
        </div>
    );
};
