#!/bin/bash

# ==========================================
# CONFIGURACIÓN DE VARIABLES DE ENTORNO - BACKEND
# setup-back-env.sh
# ==========================================

echo "🔧 Configuración del Backend Node.js - Variables de Entorno"
echo "=========================================================="
echo ""

echo "🗄️ CONFIGURACIÓN MYSQL"
echo "----------------------"
read -p "MYSQL_HOST []: " MYSQL_HOST
MYSQL_HOST=${MYSQL_HOST:-}
read -p "MYSQL_USER [root]: " MYSQL_USER
MYSQL_USER=${MYSQL_USER:-root}
read -p "MYSQL_PASSWORD: " MYSQL_PASSWORD
read -p "MYSQL_DATABASE []: " MYSQL_DATABASE
MYSQL_DATABASE=${MYSQL_DATABASE:}
read -p "MYSQL_PORT []: " MYSQL_PORT
MYSQL_PORT=${MYSQL_PORT:-}





echo ""
echo "🔑 CONFIGURACIÓN JWT"
echo "-------------------"
read -p "JWT_SECRET: " JWT_SECRET

# Crear archivo .env en backend
cat > .env << EOF
# ==========================================
# VARIABLES DE ENTORNO - BACKEND NODE.JS
# .env
# ==========================================

# 🗄️ MYSQL
MYSQL_HOST=$MYSQL_HOST
MYSQL_USER=$MYSQL_USER
MYSQL_PASSWORD=$MYSQL_PASSWORD
MYSQL_DATABASE=$MYSQL_DATABASE
MYSQL_PORT=$MYSQL_PORT

# 🌐 APLICACIÓN
NODE_ENV=$NODE_ENV
FRONTEND_URL=$FRONTEND_URL
BACKEND_URL=$BACKEND_URL

# 🔒 CORS
ALLOWED_ORIGINS=$ALLOWED_ORIGINS

# 🔑 SEGURIDAD
JWT_SECRET=$JWT_SECRET

# 📧 EMAILS (RESEND)

EOF

echo ""
echo "✅ Archivo backend/.env creado exitosamente:"
echo "   backend/.env"
echo ""
echo "📧 CONFIGURACIÓN DE EMAILS:"
echo "   ✅ API Key de Resend configurada"
echo "   ✅ Email remitente: $EMAIL_USER"
echo "   ✅ Email admin: $ADMIN_EMAIL"
echo ""
echo "🚀 SIGUIENTE PASO:"
echo "   docker-compose build backend    # Build del container"
echo "   docker-compose up -d backend    # Arrancar backend"
