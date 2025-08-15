# QA Playwright TypeScript Cucumber Practica 1

El proyecto esta basado en 

- Playwright 
- Cucumber
- TypeScript
- HTML Report

---

## 📦 Instalacion y ejecucion de pruebas

1. **Instalar deps**

   npm install

2. **Ejecutar Pruebas**

   npm run bdd-tests

3. **Correr Reporte**

   npm run open-report

Verificar que la version node este encima de 20 y encima de 10



- ANALISIS SOBRE NEW USER

Este feature no califica para ser automatizado por el momento, esto debido a que el mismo utiliza un recaptcha como validacion de I'm not a robot. 

Este feature pudiese ser automatizado si se habilita el captcha como test en los ambientes de prueba, validar en esta documentacion https://developers.google.com/recaptcha/docs/faq?hl=es-419#id-like-to-run-automated-tests-with-recaptcha.-what-should-i-do 