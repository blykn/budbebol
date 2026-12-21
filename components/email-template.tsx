import * as React from "react";

interface EmailTemplateProps {
    name: string;
    email: string;
    phone: string;
    description: string;
}

export function EmailTemplate({
    name,
    email,
    phone,
    description,
}: EmailTemplateProps) {
    return (
        <div style={{
            fontFamily: "Arial, sans-serif",
            color: "#333",
            lineHeight: "1.6",
            maxWidth: "600px",
            margin: "0 auto",
        }}>
            <h2 style={{ color: "#ea580c" }}>
                Новая заявка с сайта
            </h2>

            <p><strong>Имя:</strong> {name}</p>

            <p><strong>Почта:</strong> {email}</p>

            <p><strong>Телефон:</strong> {phone}</p>

            <div>
                <strong>Описание:</strong>

                <p style={{
                    whiteSpace: "pre-wrap",
                    backgroundColor: "#f4f4f5",
                    padding: "15px",
                    borderRadius: "8px",
                }}>
                    {description}
                </p>
            </div>
        </div>
    );
}