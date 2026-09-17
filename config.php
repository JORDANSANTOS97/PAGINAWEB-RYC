<?php
//Configuracion de pagina
$NombreEmpresa = "R&C SAS";
$Whatsapp = "573180983544";
$Telefono = "3180983544";
$Correo = "redesycomunicacionesryc@gmail.com";
$Direccion = "Cl. 11 #3-64, Centro comercial Venecia, Local 120";
$Ciudades = "Cucuta, Norte de Santander";

//planes

$jsonData = '[
    {
        "NOMBRE": "RESIDENCIAL",
        "MEGAS": 200
    },
    {
        "NOMBRE": "PLUS",
        "MEGAS": 500
    },
    {
        "NOMBRE": "DEDICADOS",
        "MEGAS": 1000
    }
]';

// Decodificar JSON a array de PHP
$plans = json_decode($jsonData, true);

?>