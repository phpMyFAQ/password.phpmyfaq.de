import React, { ChangeEvent } from 'react';
import styles from '../Input/FormField.module.scss';

interface InputPasswordProps {
    label: string;
    value: string;
    name: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}

export const InputPassword: React.FC<InputPasswordProps> = ({ label, value, name, onChange, required }) => {
    return (
        <div className={styles.field}>
            <label className={styles.label} htmlFor={name}>
                {label}
            </label>
            <input
                id={name}
                className={styles.input}
                type="password"
                name={name}
                value={value}
                onChange={onChange}
                required={required}
            />
        </div>
    );
};
