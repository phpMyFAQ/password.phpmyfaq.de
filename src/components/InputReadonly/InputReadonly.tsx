import React from 'react';
import styles from '../Input/FormField.module.scss';

interface InputReadonlyProps {
    label: string;
    value: string;
}

export const InputReadonly: React.FC<InputReadonlyProps> = ({ label, value }) => {
    return (
        <div className={styles.field}>
            <label className={styles.label} htmlFor="generatedHash">
                {label}
            </label>
            <input id="generatedHash" className={styles.input} type="text" value={value} readOnly />
        </div>
    );
};
