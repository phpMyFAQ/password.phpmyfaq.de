import React from 'react';
import styles from './Button.module.scss';

export enum ButtonType {
    BUTTON = 'button',
    SUBMIT = 'submit',
}

interface ButtonProps {
    type: ButtonType;
    children: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export const Button: React.FC<ButtonProps> = ({ type, children, onClick }) => {
    return (
        <button className={styles.button} onClick={onClick} type={type}>
            {children}
        </button>
    );
};
