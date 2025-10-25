# 🎨 APP: TEORÍA DEL COLOR COMPLETA

def obtener_color(color):
    color = color.lower()

    colores = {
        # PRIMARIOS
        "rojo": {"tipo": "Primario", "mezcla": "No se obtiene de otros colores", "rgb": (255, 0, 0), "temp": "Cálido"},
        "azul": {"tipo": "Primario", "mezcla": "No se obtiene de otros colores", "rgb": (0, 0, 255), "temp": "Frío"},
        "amarillo": {"tipo": "Primario", "mezcla": "No se obtiene de otros colores", "rgb": (255, 255, 0), "temp": "Cálido"},

        # SECUNDARIOS
        "verde": {"tipo": "Secundario", "mezcla": "Azul + Amarillo", "rgb": (0, 128, 0), "temp": "Frío"},
        "naranja": {"tipo": "Secundario", "mezcla": "Rojo + Amarillo", "rgb": (255, 165, 0), "temp": "Cálido"},
        "violeta": {"tipo": "Secundario", "mezcla": "Rojo + Azul", "rgb": (128, 0, 128), "temp": "Frío"},

        # TERCIARIOS
        "rojo anaranjado": {"tipo": "Terciario", "mezcla": "Rojo + Naranja", "rgb": (255, 83, 73), "temp": "Cálido"},
        "amarillo anaranjado": {"tipo": "Terciario", "mezcla": "Amarillo + Naranja", "rgb": (255, 191, 0), "temp": "Cálido"},
        "amarillo verdoso": {"tipo": "Terciario", "mezcla": "Amarillo + Verde", "rgb": (173, 255, 47), "temp": "Frío"},
        "azul verdoso": {"tipo": "Terciario", "mezcla": "Azul + Verde", "rgb": (0, 128, 128), "temp": "Frío"},
        "azul violáceo": {"tipo": "Terciario", "mezcla": "Azul + Violeta", "rgb": (138, 43, 226), "temp": "Frío"},
        "rojo violáceo": {"tipo": "Terciario", "mezcla": "Rojo + Violeta", "rgb": (199, 21, 133), "temp": "Cálido"},

        # NEUTROS
        "blanco": {"tipo": "Neutro", "mezcla": "Luz máxima o mezcla de todos los colores (RGB)", "rgb": (255, 255, 255), "temp": "Neutro"},
        "negro": {"tipo": "Neutro", "mezcla": "Ausencia de color o mezcla de todos los pigmentos", "rgb": (0, 0, 0), "temp": "Neutro"},
        "gris": {"tipo": "Neutro", "mezcla": "Blanco + Negro", "rgb": (128, 128, 128), "temp": "Neutro"},

        # COLORES TERROSOS Y ESPECIALES
        "café": {"tipo": "Terciario oscuro", "mezcla": "Rojo + Verde o Naranja + Azul", "rgb": (101, 67, 33), "temp": "Cálido"},
        "marrón": {"tipo": "Terciario oscuro", "mezcla": "Rojo + Verde (más rojo)", "rgb": (139, 69, 19), "temp": "Cálido"},
        "beige": {"tipo": "Neutro claro", "mezcla": "Blanco + Marrón + Amarillo", "rgb": (245, 245, 220), "temp": "Cálido"},
        "rosa": {"tipo": "Secundario claro", "mezcla": "Rojo + Blanco", "rgb": (255, 192, 203), "temp": "Cálido"},
        "turquesa": {"tipo": "Terciario", "mezcla": "Azul + Verde + un toque de Blanco", "rgb": (64, 224, 208), "temp": "Frío"},
        "celeste": {"tipo": "Secundario claro", "mezcla": "Azul + Blanco", "rgb": (135, 206, 250), "temp": "Frío"},
        "ocre": {"tipo": "Terciario", "mezcla": "Amarillo + Marrón", "rgb": (204, 119, 34), "temp": "Cálido"},
        "dorado": {"tipo": "Terciario metálico", "mezcla": "Amarillo + Marrón + Blanco", "rgb": (255, 215, 0), "temp": "Cálido"},
        "plateado": {"tipo": "Neutro metálico", "mezcla": "Gris + Blanco + Negro", "rgb": (192, 192, 192), "temp": "Neutro"},
        "vino": {"tipo": "Terciario oscuro", "mezcla": "Rojo + Azul + un toque de Negro", "rgb": (114, 47, 55), "temp": "Cálido"},
        "lavanda": {"tipo": "Terciario claro", "mezcla": "Violeta + Blanco", "rgb": (230, 230, 250), "temp": "Frío"},
        "salmon": {"tipo": "Terciario", "mezcla": "Rojo + Naranja + Blanco", "rgb": (250, 128, 114), "temp": "Cálido"},
    }

    if color in colores:
        info = colores[color]
        print(f"\n🎨 Color: {color.capitalize()}")
        print(f"🔹 Tipo: {info['tipo']}")
        print(f"🧪 Mezcla: {info['mezcla']}")
        print(f"🌡️ Temperatura: {info['temp']}")
        print(f"💡 RGB: {info['rgb']}")
    else:
        print("\n❌ Color no encontrado. Prueba con otro o usa tonos comunes como 'rojo', 'café', 'turquesa', 'lavanda'...")

# === PROGRAMA PRINCIPAL ===
print("🎨 BIENVENIDO A LA APP TEORÍA DEL COLOR 🎨")
print("👉 Escribe un color y te mostraré cómo obtenerlo, su tipo, su temperatura y su código RGB.")
print("   Ejemplos: rojo, café, rosa, turquesa, violeta, ocre, etc.\n")

while True:
    color = input("🎨 Ingresa un color (o 'salir' para terminar): ")
    if color.lower() == "salir":
        print("👋 ¡Hasta luego! Sigue creando con arte y color.")
        break
    obtener_color(color)
