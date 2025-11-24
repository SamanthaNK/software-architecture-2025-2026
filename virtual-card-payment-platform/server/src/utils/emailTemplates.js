const emailBase = (content, language = 'en') => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          line-height: 1.6;
          color: #1a1a1a;
          margin: 0;
          padding: 0;
          background-color: #f5f5f5;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        .header {
          background: #1a1a1a;
          color: #ffffff;
          padding: 32px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
          letter-spacing: -0.5px;
        }
        .content {
          padding: 40px 32px;
        }
        .content h2 {
          color: #1a1a1a;
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 16px 0;
        }
        .content p {
          color: #4a4a4a;
          margin: 0 0 16px 0;
        }
        .button {
          display: inline-block;
          padding: 14px 32px;
          background: #1a1a1a;
          color: #ffffff;
          text-decoration: none;
          border-radius: 6px;
          margin: 24px 0;
          font-weight: 500;
        }
        .info-box {
          background: #f8f8f8;
          border-left: 3px solid #1a1a1a;
          padding: 16px;
          margin: 24px 0;
          border-radius: 4px;
        }
        .footer {
          background: #f8f8f8;
          padding: 24px 32px;
          text-align: center;
          font-size: 13px;
          color: #6a6a6a;
          border-top: 1px solid #e8e8e8;
        }
        .footer p {
          margin: 4px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>VirtualPay</h1>
        </div>
        ${content}
        <div class="footer">
          <p>© ${new Date().getFullYear()} Virtual Payment Platform</p>
          <p>Douala, Cameroon</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

exports.welcomeEmail = (firstName, language = 'en') => {
  const content = {
    en: {
      subject: 'Welcome to VirtualPay',
      html: emailBase(`
        <div class="content">
          <h2>Welcome, ${firstName}!</h2>
          <p>Thank you for joining Virtual Payment Platform. Your account has been created successfully.</p>
          <p>You can now:</p>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>✓</strong> Top up your wallet with Mobile Money</p>
            <p style="margin: 8px 0;"><strong>✓</strong> Create virtual cards</p>
            <p style="margin: 8px 0;"><strong>✓</strong> Make secure online payments</p>
          </div>
          <p>If you have any questions, our support team is here to help.</p>
        </div>
      `, language),
    },
    fr: {
      subject: 'Bienvenue sur VirtualPay',
      html: emailBase(`
        <div class="content">
          <h2>Bienvenue, ${firstName}!</h2>
          <p>Merci d'avoir rejoint Virtual Payment Platform. Votre compte a été créé avec succès.</p>
          <p>Vous pouvez maintenant:</p>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>✓</strong> Recharger votre portefeuille avec Mobile Money</p>
            <p style="margin: 8px 0;"><strong>✓</strong> Créer des cartes virtuelles</p>
            <p style="margin: 8px 0;"><strong>✓</strong> Effectuer des paiements en ligne sécurisés</p>
          </div>
          <p>Si vous avez des questions, notre équipe de support est là pour vous aider.</p>
        </div>
      `, language),
    },
  };
  return content[language] || content.en;
};

exports.resetPasswordEmail = (firstName, resetUrl, language = 'en') => {
  const content = {
    en: {
      subject: 'Password Reset Request',
      html: emailBase(`
        <div class="content">
          <h2>Password Reset Request</h2>
          <p>Hello ${firstName},</p>
          <p>You requested to reset your password. Click the button below to create a new password:</p>
          <a href="${resetUrl}" class="button">Reset Password</a>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>⏱ This link expires in 10 minutes</strong></p>
            <p style="margin: 8px 0;">If you didn't request this, please ignore this email.</p>
          </div>
          <p>For security, this link can only be used once.</p>
        </div>
      `, language),
    },
    fr: {
      subject: 'Demande de réinitialisation du mot de passe',
      html: emailBase(`
        <div class="content">
          <h2>Demande de réinitialisation du mot de passe</h2>
          <p>Bonjour ${firstName},</p>
          <p>Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe:</p>
          <a href="${resetUrl}" class="button">Réinitialiser le mot de passe</a>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>⏱ Ce lien expire dans 10 minutes</strong></p>
            <p style="margin: 8px 0;">Si vous n'avez pas fait cette demande, ignorez cet e-mail.</p>
          </div>
          <p>Pour des raisons de sécurité, ce lien ne peut être utilisé qu'une seule fois.</p>
        </div>
      `, language),
    },
  };
  return content[language] || content.en;
};

exports.passwordResetConfirmation = (firstName, language = 'en') => {
  const content = {
    en: {
      subject: 'Password Changed Successfully',
      html: emailBase(`
        <div class="content">
          <h2>Password Changed</h2>
          <p>Hello ${firstName},</p>
          <p>Your password has been changed successfully.</p>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p>If you didn't make this change, please contact our support team immediately.</p>
        </div>
      `, language),
    },
    fr: {
      subject: 'Mot de passe modifié avec succès',
      html: emailBase(`
        <div class="content">
          <h2>Mot de passe modifié</h2>
          <p>Bonjour ${firstName},</p>
          <p>Votre mot de passe a été modifié avec succès.</p>
          <div class="info-box">
            <p style="margin: 8px 0;"><strong>Heure:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p>Si vous n'avez pas fait ce changement, veuillez contacter notre équipe de support immédiatement.</p>
        </div>
      `, language),
    },
  };
  return content[language] || content.en;
};

exports.accountSuspendedEmail = (firstName, language = 'en') => {
  const content = {
    en: {
      subject: 'Account Suspended',
      html: emailBase(`
        <div class="content">
          <h2>Account Suspended</h2>
          <p>Hello ${firstName},</p>
          <p>Your account has been temporarily suspended by our administrative team.</p>
          <div class="info-box">
            <p style="margin: 8px 0;">If you believe this is a mistake or need more information, please contact support.</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> support@virtualpay.cm</p>
          </div>
        </div>
      `, language),
    },
    fr: {
      subject: 'Compte suspendu',
      html: emailBase(`
        <div class="content">
          <h2>Compte suspendu</h2>
          <p>Bonjour ${firstName},</p>
          <p>Votre compte a été temporairement suspendu par notre équipe administrative.</p>
          <div class="info-box">
            <p style="margin: 8px 0;">Si vous pensez qu'il s'agit d'une erreur ou si vous avez besoin de plus d'informations, veuillez contacter le support.</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> support@virtualpay.cm</p>
          </div>
        </div>
      `, language),
    },
  };
  return content[language] || content.en;
};

exports.accountActivatedEmail = (firstName, language = 'en') => {
  const content = {
    en: {
      subject: 'Account Reactivated',
      html: emailBase(`
        <div class="content">
          <h2>Account Reactivated</h2>
          <p>Hello ${firstName},</p>
          <p>Good news! Your account has been reactivated.</p>
          <div class="info-box">
            <p style="margin: 8px 0;">You can now log in and access all platform features.</p>
          </div>
          <p>Thank you for your patience.</p>
        </div>
      `, language),
    },
    fr: {
      subject: 'Compte réactivé',
      html: emailBase(`
        <div class="content">
          <h2>Compte réactivé</h2>
          <p>Bonjour ${firstName},</p>
          <p>Bonne nouvelle! Votre compte a été réactivé.</p>
          <div class="info-box">
            <p style="margin: 8px 0;">Vous pouvez maintenant vous connecter et accéder à toutes les fonctionnalités.</p>
          </div>
          <p>Merci pour votre patience.</p>
        </div>
      `, language),
    },
  };
  return content[language] || content.en;
};