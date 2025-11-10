import sgMail from "@sendgrid/mail";
import { configDotenv } from "dotenv";
configDotenv();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendCustomMailToggleTask = async (destEmails, task) => {
    
    const taskTitle = task.name;
    const newStatusText = task.completed ? "Completada" : "Pendiente";
    const newStatusColor = task.completed ? "#28a745" : "#7d6e6cff";

    const subject = `Tu tarea "${taskTitle}" ha sido actualizada`;

    const htmlBody = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
            }
            .container {
                width: 90%;
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 12px rgba(0,0,0,0.05);
            }
            .header {
                background-color: #007bff;
                color: #ffffff;
                padding: 20px 30px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-size: 24px;
            }
            .content {
                padding: 30px;
                line-height: 1.6;
                color: #333333;
            }
            .content p {
                margin-bottom: 20px;
            }
            .task-card {
                background-color: #f9f9f9;
                border: 1px solid #eeeeee;
                border-radius: 6px;
                padding: 20px;
            }
            .task-card h2 {
                margin-top: 0;
                color: #333;
            }
            .status {
                font-size: 18px;
                font-weight: bold;
            }
            .footer {
                text-align: center;
                padding: 20px 30px;
                font-size: 12px;
                color: #888888;
                background-color: #f9f9f9;
                border-top: 1px solid #eeeeee;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Actualización de Tarea</h1>
            </div>
            <div class="content">
                <p>Hola,</p>
                <p>El estado de una de tus tareas ha sido actualizado:</p>

                <div class="task-card">
                    <h2>${taskTitle}</h2>
                    <p class="status">
                        Nuevo Estado: 
                        <span style="color: ${newStatusColor};">${newStatusText}</span>
                    </p>
                </div>
                
                <p style="margin-top: 20px;">Puedes revisar tus tareas pendientes en la aplicación.</p>
            </div>
            <div class="footer">
                <p>&copy; ${new Date().getFullYear()} TODOList.inc. Todos los derechos reservados.</p>
            </div>
        </div>
    </body>
    </html>
    `;

    const msg = {
        to: destEmails,
        from: { 
            name:'Francisco Miranda (TODOList.inc)',
            email: process.env.SENDGRID_SENDER_EMAIL
        }, // Use the email address or domain you verified above
        subject: subject,
        text:  `Hola, tu tarea "${taskTitle}" ha sido marcada como ${newStatusText}.`,
        html: htmlBody,
    };
    try {
        await sgMail.send(msg);
        console.log("✔ correo(s) enviado.");
        
    } catch (error) {
        console.error(error);
        if (error.response) {
            console.error(error.response.body)
        }
    }
};
