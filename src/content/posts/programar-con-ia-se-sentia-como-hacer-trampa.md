---
title: Programar con IA se sentía como hacer trampa
description: Un componente que me podía costar tres días estuvo listo en cinco minutos. Desde ahí, mi trabajo no es el mismo.
date: 2026-12-26
---

Hace como un año y medio, en el trabajo, llegué a pensar que estaba haciendo trampa.

Estábamos desarrollando una POC, una prueba de concepto: una app en Flutter y un mantenedor en React para esa misma app. A mí me tocó el mantenedor, y era la primera vez que empezaba un proyecto de cero en el trabajo, porque siempre lo había hecho con cosas personales. Y todo fue muy fluido. Yo ya sabía lo que tenía que hacer: crear el proyecto, los componentes, usar Zustand para manejar los estados, nada muy pesado si era una POC. Pero con GitHub Copilot avancé demasiado rápido, tanto que me empezó a dar esa sensación rara.

Hasta que me topé con una tabla.

Era una vista para listar datos, y eran demasiados: podían llegar 1000 filas. Lo comenté en una reunión de refinamiento, dije que la paginación debería hacerla el back y que yo recibiera todo listo. La respuesta fue que no se podía, por temas de capacidad, así que la responsabilidad me cayó a mí, en el front. Y claro, me vino ese pensamiento de "ya, no importa, es una POC, esto después se arregla".

Pero igual había que hacerlo. Y además no podía usar librerías externas de componentes: me tocaba crear la paginación y también el componente, todo desde cero.

Así que abrí el chat de Copilot y me puse a escribir. "Necesito un componente de paginación", pero obviamente no solo eso. Lo fui guiando paso por paso: cómo lo quería, que fuera reutilizable, que ocupara buenas prácticas. Presioné Enter.

![Un gato tecleando a toda velocidad en un computador](./gato-tecleando.gif)

A los cinco minutos ya lo tenía creado, y además integrado en la vista donde yo lo necesitaba.

Lo que antes me podía costar unos tres días se demoró cinco minutos. Ahí dije: esto ya cambió.

Para que se entienda por qué me impactó tanto, tengo que contar cómo trabajaba antes. Hace un par de años, para mí la IA era pedirle ciertas funciones a ChatGPT en el chat, o usar Copilot. Cursor ya estaba, pero nunca me gustó mucho. La IA me ayudaba con pedazos de código, pero el que entendía el proyecto era yo, y eso se hacía leyendo. Si había algo nuevo, me metía al código a ver qué servicios se llamaban, cómo se armaba el request si había un POST, de dónde salían los datos del formulario, si usaba Redux u otra cosa para guardar los estados.

Eso fue lo que cambió cuando empezaron a salir Codex, Claude Code, OpenCode o Antigravity: ahora la IA también podía tener el contexto de tu proyecto. Así que esa lectura que antes hacía yo solo, hoy la parto con ella. Si me piden un feature y no conozco el flujo, uso una skill, que son instrucciones que dejé escritas para que el agente haga esa tarea como yo quiero. Me muestra qué componentes usa el flujo que voy a tocar, qué servicios llama y en qué casos toma otra ruta.

No tengo una sola skill que sirva para todo. Las voy creando cuando me doy cuenta de que estoy repitiendo los mismos pasos, una para Angular, otra para un microservicio en Go. Y a veces devuelven más de lo que uno espera: con ese análisis hemos llegado a encontrar flujos que estaban en producción y que no teníamos considerados. Es muy distinto saberlo al momento de estimar que toparte con la sorpresa después, con la estimación ya cerrada.

Una vez que entiendo el flujo viene el desarrollo, y ahí también cambió mi parte. Programar se volvió más guiar a la IA para que haga lo que necesito, igual que con el componente de paginación. Uno es el guía, el que especifica y también el que revisa, porque hay cosas que no las hace como tú las harías, y si no especificas bien, las hace como cree mejor con el contexto que tiene en ese momento.

Y hay que revisar en serio, porque a veces hace de más. No todos los programadores escribimos código de la misma forma, y en los proyectos la IA se topa con malas prácticas o derechamente con bugs. Tú le pides un cambio y, si no le dices que no toque nada más, se pone a "arreglar" el resto sola. Suena bien, hasta que te acuerdas de que eso funcionaba, de que ahora hay que probarlo de nuevo y de que, si tocó un componente reutilizable, quizás cambió algo en otro lado.

Otras veces el problema es que se empieza a equivocar, y feo. Pasa cuando no controlas el contexto, y por eso conviene limpiarlo cada vez que terminas una tarea. Ya no pasa tanto como antes, eso sí. Hoy, a fines de 2026, la IA está haciendo muy buen código.

Por eso, si recién estás empezando a trabajar con ella, lo primero que te diría es que hagas muchos proyectos. Una web, una herramienta, una skill, un agente, lo que sea, porque la mejor forma de entrar a esto es creando cosas. Y mientras las creas, pídele siempre alternativas, nunca "haz esto" y nada más. La IA no entiende del negocio, así que el responsable de darle ese contexto eres tú. Con tus fundamentos pasa lo mismo: ella conoce los patrones de diseño y los principios SOLID, pero si no se los pides, no cuentes con que los aplique.

Haciendo eso vas a ir formando tu propio criterio, y ahí ayuda probar distintas herramientas, sin casarte con ninguna. También ayuda mirar a otros programadores que las usan, pero sé crítico. No te dejes llevar por nadie, ni siquiera por lo que digo yo. Ponlo a prueba.

Estamos en un momento hermoso para la tecnología, aunque muy cambiante e incierto. La parte de escribir código, siento que la IA ya la reemplazó casi al 100%. Pero cuando me acuerdo de ese componente de paginación, pienso que no salió solo: alguien tenía que saber qué pedir, cómo lo quería y si lo que llegó estaba bien.

Por eso ya no lo siento como trampa. La IA no vino a quitarnos el trabajo, vino a potenciar nuestro rol.
