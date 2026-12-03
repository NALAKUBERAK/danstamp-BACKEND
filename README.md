<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observer](https://observer.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Danstamp API

The interactive OpenAPI reference is available at `/docs`.

### Main workflows

- Public catalog: `GET /productos`, `GET /productos/catalogo`, `GET /categorias`,
  `GET /tipo-trabajo`, and `GET /tipos-documento`. The paginated product catalog
  supports `search`, `categoryId`, `minPrice`, `maxPrice`, `page`, and `limit`.
- Product images: administrators can submit an `imagen` multipart file (JPG, PNG,
  or WEBP, up to 5 MB) to `POST /productos` or `PATCH /productos/:id`.
- Product checkout: authenticated customers submit catalog IDs and quantities to
  `POST /pedidos/checkout`. Prices are read from the database, stock is locked and
  decremented in a transaction, and the order total is calculated by the API.
- Service quotes: customers use `POST /pedidos/cotizaciones`; staff send a quote
  with `PATCH /pedidos/:id/enviar-cotizacion`; the customer accepts or rejects
  with `POST /pedidos/:id/aceptar-cotizacion` or
  `POST /pedidos/:id/rechazar-cotizacion`.
- Payments are manual transfers/cash/card, not an online payment gateway.
  `POST /pagos` accepts multipart fields and a required `comprobante` (JPG, PNG,
  WEBP, or PDF, up to 5 MB). Supported bank methods include Nequi, Daviplata,
  Bre-B, and Bancolombia. Staff validate or reject through `PATCH /pagos/:id`;
  validated totals cannot exceed the order total.
- Admin reports: `/admin/reportes/ventas`, `/admin/reportes/pedidos-por-estado`,
  `/admin/reportes/productos-mas-vendidos`, and `/admin/reportes/stock-bajo`.
- Password recovery: request a code with `POST /auth/forgot-password`, verify
  it with `POST /auth/verify-reset-code`, then set a new password with
  `POST /auth/reset-password` using the short-lived token returned by the
  verification endpoint. Codes expire after 10 minutes, can only be used once,
  and have a five-attempt limit. The frontend flow is available at
  `/recuperar-contrasena`.

### Configuration and database migration

Copy `.env.example` to `.env` and provide real secrets through the deployment
environment. Never commit `.env`. Password recovery requires `MAIL_HOST`,
`MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, and `MAIL_FROM`. For Gmail, enable
2-Step Verification on the sender account and create a Google App Password; put
that App Password in `MAIL_PASSWORD` (never the account password). The default
Gmail SMTP settings are `smtp.gmail.com` on port `587`, with `MAIL_FROM` using
the authenticated Gmail address or a verified alias. Keep these values in
`.env` or deployment secrets; do not commit them.

Email and WhatsApp order notifications are opt-in through
`NOTIFICATIONS_EMAIL_ENABLED` and `NOTIFICATIONS_WHATSAPP_ENABLED`. WhatsApp
requires a Meta Cloud API access token, phone-number ID, and the recipient
country calling code. Provider delivery failures are logged without undoing a
completed order/payment operation.

Before deploying, back up the database. If the security-features migration has
not yet been applied, execute `migrations/202611120001_security_features.sql`
once. The registered TypeORM migration adds OTP verification metadata to the
password-reset table automatically at startup and expires any pending legacy
reset links once; affected users can request a new code.

Set `NODE_ENV=development` locally and `NODE_ENV=production` in deployments
(the default is production for safety). Automatic entity synchronization is
disabled in every environment because this database already has tables that
TypeORM synchronization may try to recreate. TypeORM runs registered migrations
automatically at startup in development and deployments. Add schema changes as
`MigrationInterface` classes so they are applied without a manual run step.
Back up production data before deploying schema changes.

Run `npm test -- --runInBand` for the unit tests and `npm run build` to compile.
