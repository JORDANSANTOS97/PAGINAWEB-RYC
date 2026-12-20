import { SITE } from './site.config';
import { waLink } from '../utils/whatsapp';

export interface LegalResource {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly download?: boolean;
}

export interface LegalSection {
  readonly id: string;
  readonly title: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly string[];
  readonly ordered?: boolean;
  readonly note?: string;
  readonly resources?: readonly LegalResource[];
}

export interface LegalPageData {
  readonly slug: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly sections: readonly LegalSection[];
  readonly resources?: readonly LegalResource[];
}

const WHATSAPP_ASESOR = waLink(
  'Hola, tengo una duda sobre la información legal publicada en la página web de R&C.',
);

export const LEGAL_PAGES = {
  'internet-sano': {
    slug: 'internet-sano',
    eyebrow: 'Información legal',
    title: 'Internet Sano',
    lead: 'Internet Sano es la campaña del Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC) para prevenir la explotación sexual de niñas, niños y adolescentes en Internet. En cumplimiento de la Ley 679 de 2001 y del Decreto 1524 de 2002, RYC SAS informa a sus usuarios cómo actuar y dónde denunciar.',
    sections: [
      {
        id: 'compromiso',
        title: 'Nuestro compromiso',
        paragraphs: [
          'RYC SAS, como parte de su compromiso social y en cumplimiento de las normas vigentes, informa a sus usuarios sobre la existencia y los alcances de la Ley 679 de 2001 y sus decretos reglamentarios, y sobre los sitios en que pueden denunciar ante las autoridades competentes la presencia de contenidos de pornografía infantil en la red.',
          'En desarrollo de la campaña Internet Sano, y en cumplimiento de la Ley 679 de 2001 y del Decreto 1524 de 2002, RYC SAS adoptó el Código de Conducta para el manejo y aprovechamiento de redes globales de información y la protección de los menores de edad contra la pornografía infantil. Su objetivo es prevenir la divulgación de este tipo de material a través de las redes y equipos de cómputo bajo su administración y evitar el acceso de menores de edad a cualquier tipo de material pornográfico.',
        ],
      },
      {
        id: 'canales-de-denuncia',
        title: 'Canales oficiales de denuncia',
        paragraphs: [
          'Si conoces sitios o contenidos que vulneren los derechos de niñas, niños y adolescentes, denuncia ante estas entidades oficiales:',
        ],
        resources: [
          {
            label: 'Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC)',
            description: 'Línea anticorrupción: 01-800-091-2667.',
            href: 'https://www.mintic.gov.co/portal/inicio/',
          },
          {
            label: 'Fiscalía General de la Nación',
            description: 'Línea nacional gratuita: 01 8000 919 748.',
            href: 'https://www.fiscalia.gov.co/colombia/',
          },
          {
            label: 'Policía Nacional — Denuncia en línea',
            description: 'Grupo Investigativo de Delitos Informáticos (DIJIN).',
            href: 'https://adenunciar.policia.gov.co/',
          },
          {
            label: 'Instituto Colombiano de Bienestar Familiar (ICBF)',
            description: 'Línea gratuita nacional: 01 8000 918 080.',
            href: 'https://www.icbf.gov.co/',
          },
          {
            label: 'Te Protejo — Línea de reporte',
            description: 'Reporte de contenido de explotación sexual de niñas, niños y adolescentes.',
            href: 'https://teprotejo.org/',
          },
        ],
      },
      {
        id: 'control-parental',
        title: 'Control parental y navegación segura',
        paragraphs: [
          'Además de la denuncia, recomendamos a padres, madres y cuidadores instalar herramientas de filtrado y control parental en los equipos y en la red del hogar, y acompañar el uso de Internet de los menores:',
        ],
        items: [
          'Activa el control parental del sistema operativo, del navegador o del router para limitar el acceso a contenidos para adultos.',
          'Usa servicios de filtrado DNS seguro o programas de control parental reconocidos y mantén actualizadas sus listas de bloqueo.',
          'Supervisa el uso de dispositivos y conversa con niñas, niños y adolescentes sobre los riesgos de compartir información personal.',
          'Ante cualquier sospecha de contacto con redes de explotación, denuncia de inmediato a las autoridades y no reenvíes el contenido.',
        ],
      },
      {
        id: 'normas',
        title: 'Normas de referencia',
        items: [
          'Ley 679 de 2001: expide el estatuto para prevenir y contrarrestar la explotación, la pornografía y el turismo sexual con menores de edad, en desarrollo del artículo 44 de la Constitución Política.',
          'Decreto 1524 de 2002: reglamenta el artículo 5.º de la Ley 679 de 2001 y establece las medidas técnicas y administrativas para evitar el acceso de menores de edad a contenido pornográfico en Internet.',
          'Decreto 067 de 2003: adiciona y aclara las medidas del Decreto 1524 de 2002, en especial las relacionadas con los responsables de redes y proveedores de servicios de Internet.',
          'Ley 1336 de 2009: adiciona y robustece la Ley 679 de 2001 con deberes de autorregulación y facultades de control para las autoridades.',
        ],
        resources: [
          {
            label: 'Ley 679 de 2001 — texto en el Gestor Normativo',
            description: 'Función Pública · gestornormativo.norma.php?i=18309',
            href: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=18309',
          },
          {
            label: 'Resumen de la Ley 1336 de 2009',
            description: 'Página informativa de RYC SAS.',
            href: '/ley-1336-de-2009',
          },
        ],
      },
    ],
  },

  'ley-1336-de-2009': {
    slug: 'ley-1336-de-2009',
    eyebrow: 'Información legal',
    title: 'Ley 1336 de 2009',
    lead: 'La Ley 1336 de 2009 adiciona y robustece la Ley 679 de 2001, de lucha contra la explotación, la pornografía y el turismo sexual con niños, niñas y adolescentes. Esta página resume sus disposiciones y cómo las aplica RYC SAS.',
    sections: [
      {
        id: 'que-hace',
        title: '¿Qué hace la Ley 1336 de 2009?',
        paragraphs: [
          'La Ley 1336 de 2009 amplía el estatuto de protección de la niñez en Internet. Introduce deberes de autorregulación para sectores como el turismo, las aerolíneas y los cafés internet, y refuerza las facultades de inspección, vigilancia y control del Estado sobre quienes prestan servicios de Internet.',
          'Para los proveedores de servicios de Internet, la ley precisa las facultades del Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC) para exigir información y ordenar la incorporación de cláusulas contractuales que prohíban y bloqueen páginas con contenido de pornografía con menores de edad.',
        ],
        note: 'La versión anterior de este sitio titulaba esta página como «Ley 1339 de 2009». El texto legal que se cita y desarrolla corresponde a la Ley 1336 de 2009.',
      },
      {
        id: 'autorregulacion',
        title: 'Autorregulación y códigos de conducta',
        items: [
          'Prestadores de servicios turísticos y establecimientos de hospedaje: adoptar y fijar en lugar público códigos de conducta eficaces que prevengan la explotación sexual de niñas, niños y adolescentes en su actividad.',
          'Aerolíneas: adoptar códigos de conducta eficaces, formulados con la participación del sector y verificados por la Aeronáutica Civil.',
          'Cafés internet y establecimientos que prestan servicios de Internet al público: publicar en lugar visible un reglamento de uso adecuado de la red, cuyo incumplimiento puede generar la suspensión del servicio al usuario o visitante.',
          'Las autoridades distritales y municipales realizan actividades periódicas de inspección y vigilancia sobre el cumplimiento de estas obligaciones.',
        ],
      },
      {
        id: 'proveedores',
        title: 'Deberes de los proveedores de servicios de Internet',
        items: [
          'Informar al MinTIC qué mecanismos o filtros de control utilizan para el bloqueo de páginas con contenido de pornografía con menores de edad.',
          'Incorporar en los contratos de prestación de servicios las cláusulas obligatorias de prohibición y bloqueo de ese tipo de contenidos.',
          'Permitir el acceso de las autoridades judiciales y de policía a sus redes cuando se adelante el seguimiento de un número IP desde el cual se produzcan violaciones a la ley.',
          'Adoptar códigos de conducta y mecanismos de prevención en sus redes, y atender los requerimientos de información de las autoridades competentes.',
        ],
      },
      {
        id: 'compromiso-ryc',
        title: 'Compromiso de RYC SAS',
        paragraphs: [
          'RYC SAS cumple la Ley 679 de 2001 y la Ley 1336 de 2009 mediante la adopción de un código de conducta para el manejo de sus redes, la publicación de esta información para sus usuarios, la atención de los requerimientos de las autoridades y la promoción de la denuncia a través de los canales oficiales.',
        ],
        resources: [
          {
            label: 'Internet Sano: canales oficiales de denuncia',
            description: 'Información y enlaces de RYC SAS.',
            href: '/internet-sano',
          },
          {
            label: 'Consulta normativa — Función Pública',
            description: 'Gestor Normativo del Estado colombiano.',
            href: 'https://www.funcionpublica.gov.co/eva/gestornormativo/',
          },
        ],
      },
    ],
  },

  'seguridad-en-la-red': {
    slug: 'seguridad-en-la-red',
    eyebrow: 'Información legal',
    title: 'Seguridad en la Red',
    lead: 'Recomendaciones prácticas para que navegues de forma segura: cómo reconocer el phishing, cómo reducir el spam y cómo proteger tus equipos de los virus informáticos. RYC SAS comparte estas buenas prácticas con sus usuarios.',
    sections: [
      {
        id: 'phishing',
        title: 'Phishing: la estafa de la suplantación',
        paragraphs: [
          'El phishing es una modalidad de estafa diseñada para robar la identidad del usuario. Consiste en obtener información como números de tarjetas de crédito, contraseñas, datos de cuentas u otra información personal por medio de engaños. Se recibe habitualmente a través de correos electrónicos, mensajes o ventanas emergentes.',
          'El estafador envía mensajes que parecen provenir de sitios reconocidos o de confianza, como un banco o la empresa de la tarjeta de crédito, e incluye un vínculo falso que lleva a una copia idéntica del sitio oficial. Cuando el usuario introduce sus datos, estos se transmiten directamente al delincuente, que puede usarlos para realizar compras, solicitar créditos o robar su identidad.',
        ],
        items: [
          'Nunca respondas solicitudes de información personal a través de correo electrónico. Ante la duda, contacta a la entidad por un canal oficial que conozcas.',
          'Desconfía de mensajes que piden «actualizar datos», «verificar la cuenta» o cambiar contraseñas, incluso si parecen de tu banco o de servicios de pago.',
          'Para visitar un sitio, introduce directamente la dirección URL en la barra del navegador en lugar de hacer clic en el enlace.',
          'Comprueba que el sitio use conexión cifrada (https://) y que el dominio esté escrito correctamente.',
          'Mantén actualizados el sistema operativo, el navegador y las aplicaciones de seguridad.',
          'Si administras servidores web, aplica las actualizaciones de seguridad: los atacantes buscan servidores vulnerables para alojar páginas falsas que afectan la reputación de la IP.',
          'Comunica cualquier delito relacionado con tu información personal a las autoridades competentes.',
        ],
        note: 'A nivel de red, RYC SAS implementa filtros anti-spam que reducen el correo relacionado con phishing antes de que llegue a tus bandejas.',
      },
      {
        id: 'spam',
        title: 'Spam o correo basura',
        paragraphs: [
          'Se llama spam o correo basura a los mensajes no solicitados, habitualmente de tipo publicitario, enviados en cantidades masivas. Aunque puede difundirse por distintas vías, lo más común es el correo electrónico. RYC SAS cuenta con una plataforma que protege a sus usuarios frente a este tipo de correos.',
        ],
        items: [
          'Si no reconoces al remitente, no abras los archivos adjuntos ni hagas clic en los enlaces, aunque tengas un filtro anti-spam activo.',
          'Nunca hagas clic en el vínculo para «darte de baja» de un correo no deseado: los spammers lo usan para confirmar que tu cuenta está activa.',
          'Para acceder a un enlace, cierra el mensaje y escribe la dirección directamente en el navegador.',
          'Cuidado con los sitios donde registras tu correo: muchas listas se venden o se filtran.',
          'Prefiere cuentas de correo con números y letras, más difíciles de adivinar por programas automatizados.',
          'Si administras servidores de correo, evita configuraciones abiertas (open relay) y mantén el software actualizado.',
        ],
        note: 'Si tu conexión presenta problemas para enviar correos porque la IP fue reportada en listas negras, comunícate con nuestro equipo de soporte para orientarte en el desbloqueo y toma medidas para no seguir enviando correo no deseado.',
      },
      {
        id: 'virus',
        title: 'Virus informáticos',
        paragraphs: [
          'Un virus informático es un programa que se copia automáticamente y altera el funcionamiento normal del equipo sin el permiso o el conocimiento del usuario. Puede destruir datos almacenados o resultar simplemente molesto. Los virus se propagan replicándose y algunos incluyen una carga dañina (payload) para causar daños, bloquear redes o generar tráfico inútil.',
        ],
        items: [
          'No abras archivos adjuntos de remitentes desconocidos, aunque tengas antivirus, y desconfía de mensajes que invitan a «ejecutar este programa y ganar un premio» (ingeniería social).',
          'Evita instalar software pirata o de baja procedencia descargado de redes P2P: muchas de esas descargas ocultan virus.',
          'Mantén actualizados el sistema operativo y los aplicativos instalados, ya que los virus aprovechan fallas de seguridad.',
          'Instala un antivirus o una solución de seguridad actualizada y realiza análisis periódicos.',
          'Haz copias de respaldo de tu información importante.',
        ],
        note: 'RYC SAS cuenta con filtros especializados que detectan y bloquean correos con virus en sus plataformas de correo, incluido el análisis heurístico y de firmas conocidas.',
      },
    ],
  },

  'tratamiento-de-datos': {
    slug: 'tratamiento-de-datos',
    eyebrow: 'Información legal',
    title: 'Política de Tratamiento de Datos Personales',
    lead: 'RYC SAS reconoce que el titular de los datos personales tiene derecho a contar con una expectativa razonable de privacidad. Esta política describe cómo recolectamos, almacenamos, usamos y protegemos los datos personales, en cumplimiento de la Ley 1581 de 2012 y sus decretos reglamentarios.',
    sections: [
      {
        id: 'responsable',
        title: 'Responsable del tratamiento',
        paragraphs: [
          'RYC SAS, con domicilio en Cúcuta, Norte de Santander (Colombia), es el responsable del tratamiento de los datos personales que recolecta a través de esta página web, de sus canales de atención y de la relación contractual con sus clientes, empleados y proveedores.',
        ],
        items: [
          'Correo electrónico: redesycomunicacionesryc@gmail.com',
          'Teléfono y WhatsApp: +57 318 098 3544',
          'Dirección: Cl. 11 #3-64, Centro Comercial Venecia, Local 120, Cúcuta, Norte de Santander.',
        ],
      },
      {
        id: 'finalidades',
        title: 'Finalidades del tratamiento',
        items: [
          'Cobro y recaudo de obligaciones contractuales y pago de obligaciones.',
          'Envío de información a entidades de control como el MinTIC cuando lo solicite de manera expresa.',
          'Soporte en procesos de auditoría interna y externa.',
          'Envío y recepción de mensajes informativos a usuarios.',
          'Registro de la información de usuarios, empleados y proveedores en nuestras bases de datos.',
          'Contacto con usuarios, empleados o proveedores para el envío de información relacionada con la relación contractual, comercial y obligacional.',
          'Cumplimiento de los deberes que como responsable de la información y de los datos personales nos corresponden.',
          'Propósitos de seguridad y prevención del fraude.',
          'Cualquier otra finalidad que resulte del desarrollo del contrato o de la relación entre el titular y RYC SAS.',
        ],
      },
      {
        id: 'autorizacion',
        title: 'Autorización y alcance del tratamiento',
        paragraphs: [
          'Si el titular nos proporciona datos personales, esa información se utilizará solo para los propósitos aquí señalados. RYC SAS no procederá a vender, licenciar, transmitir ni divulgar la información fuera de la empresa, salvo que el titular lo autorice expresamente o exista un deber legal.',
          'Para poner en práctica los propósitos descritos, los datos personales podrán ser conocidos por el personal de recursos humanos, encargados, consultores, asesores y entidades de control, según corresponda. RYC SAS podrá subcontratar a terceros el procesamiento de determinadas funciones o información. A dichos terceros se les advierte la necesidad de proteger la información con medidas de seguridad apropiadas, se les prohíbe usar los datos para fines propios y se les impide divulgarlos a otros.',
        ],
      },
      {
        id: 'transferencias',
        title: 'Transferencias y transmisiones de datos',
        paragraphs: [
          'RYC SAS podrá transferir o transmitir los datos personales a compañías en el extranjero por razones de seguridad, eficiencia administrativa y mejor servicio, de conformidad con las autorizaciones de cada titular. RYC SAS adopta las medidas del caso para que esas compañías implementen estándares de seguridad y protección de datos personales similares a los previstos en esta política.',
          'En el caso de transmisión de datos personales se suscribirá el contrato de transmisión previsto en el Decreto 1377 de 2013. Cuando cese la necesidad del tratamiento, los datos podrán ser eliminados de las bases de datos de RYC SAS o archivados de forma segura para que solo se divulguen cuando haya lugar de acuerdo con la ley.',
        ],
      },
      {
        id: 'derechos',
        title: 'Derechos del titular',
        items: [
          'Conocer, actualizar y rectificar sus datos personales.',
          'Solicitar prueba de la autorización otorgada a RYC SAS.',
          'Ser informado sobre el uso que se ha dado a sus datos personales.',
          'Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la normativa de protección de datos.',
          'Revocar la autorización y solicitar la eliminación de los datos cuando no exista un deber legal de conservarlos.',
          'Acceder en forma gratuita a sus datos personales.',
          'Presentar consultas y reclamos a través de nuestros canales de atención.',
        ],
      },
      {
        id: 'datos-sensibles',
        title: 'Datos sensibles',
        paragraphs: [
          'El titular autoriza de manera expresa, informada y específica a RYC SAS para realizar el tratamiento de los datos sensibles que suministre libremente. Cuando el tratamiento de datos sensibles sea necesario para una finalidad distinta de las relacionadas en esta política, RYC SAS informará de forma previa y explícita qué datos son sensibles y la finalidad de su tratamiento.',
          'Ninguno de los servicios que el titular obtenga de RYC SAS estará condicionado al suministro de datos sensibles. El titular no está obligado a autorizar su tratamiento; sin embargo, si el conocimiento de dichos datos es necesario para la prestación de un servicio, RYC SAS no podrá prestarlo cuando el titular decida no autorizarlo.',
        ],
      },
      {
        id: 'vigencia',
        title: 'Vigencia y atención de solicitudes',
        paragraphs: [
          'Esta política rige desde su publicación y permanece vigente mientras RYC SAS realice tratamiento de datos personales. Las consultas y reclamos relacionados con datos personales pueden enviarse a redesycomunicacionesryc@gmail.com o a la dirección física indicada, y se atenderán en los términos y plazos de la Ley 1581 de 2012.',
        ],
        resources: [
          {
            label: 'Escribir al responsable de datos personales',
            description: 'Correo electrónico de RYC SAS.',
            href: 'mailto:redesycomunicacionesryc@gmail.com',
          },
          {
            label: 'Radicar una PQRSF',
            description: 'Formulario de peticiones, quejas, reclamos, sugerencias y felicitaciones.',
            href: '/pqrs',
          },
        ],
      },
    ],
  },

  'como-llegamos-a-tu-hogar': {
    slug: 'como-llegamos-a-tu-hogar',
    eyebrow: 'Cobertura y tecnología',
    title: '¿Cómo llegamos a tu hogar?',
    lead: 'En RYC SAS llevamos conectividad a zonas urbanas y rurales de Cúcuta y Norte de Santander con dos tecnologías complementarias: conexión inalámbrica por radio y fibra óptica. Así llega el servicio hasta tu domicilio.',
    sections: [
      {
        id: 'conexion-inalambrica',
        title: 'Conexión inalámbrica por radio',
        paragraphs: [
          'Para conectar a nuestros clientes por radio utilizamos enlaces punto a multipunto que unen al usuario con uno de nuestros nodos, ubicados en lugares estratégicos de la ciudad y del campo. Este esquema nos permite brindar cobertura y disponibilidad, y llegar a zonas urbanas y rurales donde el despliegue de fibra es más complejo.',
        ],
        items: [
          'Requiere línea de vista despejada entre la antena del cliente y el nodo más cercano.',
          'Es una alternativa para zonas rurales y sectores de difícil acceso para la fibra óptica.',
        ],
      },
      {
        id: 'fibra-optica',
        title: 'Fibra óptica hasta tu hogar',
        paragraphs: [
          'Para conectar a nuestros clientes en fibra hemos desplegado red en varios sectores, lo que nos permite llegar a casi todas las casas de las zonas cubiertas. La cobertura de fibra se concentra en sectores urbanos o relativamente poblados; también podemos atender áreas aún no cubiertas, como barrios cerrados o comunidades nuevas, o sitios donde la línea de vista hacia el nodo inalámbrico es escasa.',
        ],
      },
      {
        id: 'verifica-cobertura',
        title: 'Verifica tu cobertura',
        paragraphs: [
          'La disponibilidad depende de tu dirección exacta. Escríbenos por WhatsApp con tu dirección y te confirmamos si tenemos cobertura y cuál es la mejor tecnología para tu caso.',
        ],
        resources: [
          {
            label: 'Consulta nuestras zonas de cobertura',
            description: 'Municipios y sectores donde prestamos servicio.',
            href: '/cobertura',
          },
          {
            label: 'Hablar con un asesor por WhatsApp',
            description: SITE.whatsappDisplay,
            href: WHATSAPP_ASESOR,
          },
          {
            label: 'Ver planes de internet',
            description: 'Planes simétricos de 200, 500 y 1000 Mbps.',
            href: '/#planes',
          },
        ],
      },
    ],
  },

  'regimen-de-proteccion': {
    slug: 'regimen-de-proteccion',
    eyebrow: 'Información legal',
    title: 'Régimen de Protección de los Derechos de los Usuarios',
    lead: 'El Régimen de Protección de los Derechos de los Usuarios de Servicios de Comunicaciones, expedido por la Comisión de Regulación de Comunicaciones (CRC), regula la relación entre los operadores de telefonía, internet y televisión por suscripción y sus usuarios. Aquí encontrarás los derechos y deberes más importantes y podrás descargar la cartilla oficial.',
    resources: [
      {
        label: 'Cartilla oficial de la CRC (PDF)',
        description: 'Régimen de protección de los derechos de los usuarios de servicios de comunicaciones.',
        href: '/assets/docs/regimen-proteccion-usuarios-crc.pdf',
        download: true,
      },
      {
        label: 'Comisión de Regulación de Comunicaciones (CRC)',
        description: 'Sitio oficial: www.crcom.gov.co',
        href: 'https://www.crcom.gov.co/',
      },
    ],
    sections: [
      {
        id: 'ambito',
        title: 'Ámbito de aplicación y principios',
        paragraphs: [
          'El régimen aplica a todas las relaciones entre operadores de servicios de comunicaciones (telefonía, internet y televisión por suscripción) y los usuarios: en el ofrecimiento del servicio, la celebración del contrato, su ejecución y su terminación. También aplica a micro y pequeñas empresas cuando el objeto del contrato sea internet o telefonía y no se hayan pactado soluciones técnicas a la medida.',
          'Entre sus principios están la favorabilidad (cualquier duda en la interpretación de las normas, del contrato o de las condiciones del servicio se resuelve a favor del usuario), la libre elección de operador, planes, servicios y equipos, la calidad en la prestación continua del servicio, la información clara, cierta, completa, oportuna y gratuita, y la gratuidad en los trámites para presentar PQR.',
        ],
      },
      {
        id: 'derechos',
        title: 'Principales derechos del usuario',
        items: [
          'Recibir los servicios contratados de manera continua, sin interrupciones y con calidad.',
          'Que no te cobren tarifas que no hayan sido aceptadas previamente.',
          'Presentar PQR por cualquiera de los medios de atención y recibir atención integral y una respuesta oportuna.',
          'Terminar el contrato en cualquier momento y a través de cualquiera de los medios de atención.',
          'Ser compensado por fallas en la prestación del servicio.',
          'Recibir protección de la información que envías y recibes a través de la red del operador.',
          'Consultar la velocidad de tu servicio de acceso a internet.',
        ],
      },
      {
        id: 'obligaciones',
        title: 'Principales obligaciones del usuario',
        items: [
          'Informarte acerca de las condiciones de los servicios antes de contratarlos.',
          'Cumplir las condiciones del contrato y pagar las obligaciones acordadas en las fechas pactadas.',
          'No cometer ni participar en actividades de fraude.',
          'Hacer uso adecuado y respetuoso de los medios de atención del operador.',
          'Informar al operador cualquier falla en la prestación del servicio.',
          'Hacer uso de equipos terminales homologados y reportar de inmediato su hurto o extravío.',
        ],
      },
      {
        id: 'contrato',
        title: 'Contratación, modificaciones y permanencia mínima',
        items: [
          'El servicio debe iniciarse dentro de los 15 días hábiles siguientes a la contratación, salvo que se acuerde otro plazo por escrito. Si no se inicia, puedes terminar el contrato y pedir la devolución de lo pagado.',
          'El operador no puede modificar el contrato ni cobrar servicios que no hayas aceptado. Si cambia las condiciones, puedes terminar el contrato sin pagar la cláusula de permanencia mínima.',
          'En servicios fijos no se permite cláusula de permanencia mínima. En servicios móviles solo puede pactarse una vez, por un máximo de 12 meses, con tu aceptación escrita y a cambio de un descuento o del pago diferido del cargo por conexión. Siempre debe ofrecerse la opción de contratar sin permanencia.',
          'Las promociones y ofertas informadas por cualquier medio de atención obligan al operador y deben informarte sus condiciones y restricciones antes de que las aceptes.',
          'Puedes solicitar la suspensión del servicio hasta por 2 meses al año y ceder el contrato a un tercero con autorización escrita; el operador responde la solicitud en 15 días hábiles.',
          'Puedes terminar el contrato o cancelar servicios presentando la solicitud al menos 3 días hábiles antes del corte del periodo de facturación.',
        ],
      },
      {
        id: 'pagos',
        title: 'Tarifas, facturación y compensaciones',
        items: [
          'El contrato debe indicar las tarifas y la forma en que se modificarán. Los incrementos deben informarse por la misma vía de la factura con al menos 5 días hábiles de anticipación; si no estás de acuerdo, puedes terminar el contrato.',
          'Recibirás la factura como mínimo 5 días hábiles antes de la fecha de pago.',
          'Cuando haya deficiencias en telefonía o internet por más de 2,5 horas continuas o interrumpidas dentro de un mismo mes, tienes derecho a una compensación automática por el tiempo en que el servicio no estuvo disponible.',
          'Si el servicio se suspende por no pago, la facturación se suspende y el operador debe reconectar dentro de los 3 días hábiles siguientes al pago. La reconexión solo puede cobrarse por los costos estrictamente asociados a la operación.',
          'Puedes presentar PQR sobre tu factura antes de la fecha de pago y no pagar las sumas reclamadas; si ya pagaste, tienes 6 meses desde la fecha de pago oportuno para reclamar.',
        ],
      },
      {
        id: 'pqr',
        title: 'PQR, recursos y silencio administrativo positivo',
        items: [
          'Puedes presentar PQR en cualquier momento y por cualquiera de los medios de atención, sin abogado, sin autenticaciones y sin que el pago de la factura sea requisito.',
          'El operador debe responder en máximo 15 días hábiles por el mismo medio en que presentaste la solicitud.',
          'Recibirás la constancia de presentación y el Código Único Numérico (CUN) para consultar el estado del trámite.',
          'Si no estás de acuerdo con la respuesta, dentro de los 10 días hábiles siguientes puedes interponer el recurso de reposición y, en subsidio, el de apelación ante la Superintendencia de Industria y Comercio (SIC), que resolverá de manera definitiva.',
          'Si no recibes respuesta dentro del término legal, se entiende que tu PQR fue resuelta a tu favor (silencio administrativo positivo) y el operador debe hacer efectiva tu solicitud dentro de las 72 horas siguientes.',
        ],
      },
      {
        id: 'presenta-tu-pqr',
        title: '¿Dónde presentar tu PQR con RYC SAS?',
        paragraphs: [
          'Puedes radicar peticiones, quejas, reclamos, sugerencias y felicitaciones a través de nuestro formulario PQRSF, por WhatsApp, teléfono o correo electrónico. Conserva el número de radicado que te entreguemos para hacer seguimiento a tu solicitud.',
        ],
        resources: [
          {
            label: 'Radicar PQRSF en línea',
            description: 'Formulario oficial de RYC SAS.',
            href: '/pqrs',
          },
          {
            label: 'Escribir por WhatsApp',
            description: SITE.whatsappDisplay,
            href: WHATSAPP_ASESOR,
          },
        ],
        note: 'También puedes acudir a la Superintendencia de Industria y Comercio (SIC) o a la Comisión de Regulación de Comunicaciones (CRC) para consultar tus derechos como usuario de servicios de comunicaciones.',
      },
    ],
  },

  'modelo-de-contrato': {
    slug: 'modelo-de-contrato',
    eyebrow: 'Información legal',
    title: 'Modelo de Contrato de Servicios Fijos',
    lead: 'Consulta y descarga el modelo de contrato único de servicios fijos que RYC SAS celebra con sus usuarios: condiciones comerciales, características del plan, pago y facturación, permanencia mínima, medios de atención y régimen de protección al usuario.',
    sections: [
      {
        id: 'que-incluye',
        title: '¿Qué incluye el contrato?',
        items: [
          'Información del suscriptor y condiciones comerciales del plan contratado.',
          'Principales obligaciones del usuario y del operador.',
          'Condiciones de calidad, compensación y cláusula de permanencia mínima, cuando aplique.',
          'Reglas de pago, facturación, suspensión, cesión, cambio de domicilio y terminación.',
          'Medios de atención y procedimiento para presentar PQR y recursos.',
        ],
      },
      {
        id: 'descarga',
        title: 'Descarga el modelo',
        paragraphs: [
          'El documento se entrega en formato PDF listo para diligenciar con tu asesor comercial. Si tienes dudas sobre alguna cláusula, escríbenos antes de firmar.',
        ],
        resources: [
          {
            label: 'Descargar modelo de contrato (PDF)',
            description: 'Contrato único de servicios fijos — RYC SAS.',
            href: '/assets/docs/modelo-contrato-servicios-fijos.pdf',
            download: true,
          },
          {
            label: 'Régimen de protección de los derechos de los usuarios',
            description: 'Derechos, deberes y procedimiento de PQR.',
            href: '/regimen-de-proteccion',
          },
          {
            label: 'Radicar una PQRSF',
            description: 'Formulario de peticiones, quejas, reclamos, sugerencias y felicitaciones.',
            href: '/pqrs',
          },
        ],
      },
      {
        id: 'datos-operador',
        title: 'Datos del operador',
        items: [
          'Razón social: RYC SAS — Redes y Comunicaciones.',
          'NIT: 901.950.794-3.',
          'Domicilio: Cúcuta, Norte de Santander, Colombia.',
          'Correo electrónico: redesycomunicacionesryc@gmail.com',
          'Teléfono y WhatsApp: +57 318 098 3544',
          'Sitio web: https://ryc-sas.com',
        ],
      },
    ],
  },
} as const satisfies Record<string, LegalPageData>;

export type LegalSlug = keyof typeof LEGAL_PAGES;

export const LEGAL_PAGE_LIST: readonly LegalPageData[] = Object.values(LEGAL_PAGES);
