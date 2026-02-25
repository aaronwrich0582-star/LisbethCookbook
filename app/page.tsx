'use client';

import { useState } from 'react';

interface Recipe {
  id: number;
  icon: string;
  title: string;
  time: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
  categories: string[];
  image?: string;
}

type GeneratedRecipeResponse = {
  title: string;
  time: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
  categories: string[];
};

const recipes: Recipe[] = [
  {
    id: 1,
    icon: '🍪',
    title: 'Galletas Clásicas de Chispas de Chocolate',
    time: '30 min',
    servings: '24 galletas',
    ingredients: [
      '2¼ tazas de harina para todo uso',
      '1 cucharadita de bicarbonato de sodio',
      '1 taza de mantequilla, ablandada',
      '¾ taza de azúcar granulada',
      '¾ taza de azúcar morena',
      '2 huevos grandes',
      '2 tazas de chispas de chocolate'
    ],
    instructions: [
      'Precalentar el horno a 375°F. Mezclar la harina y el bicarbonato de sodio.',
      'Batir la mantequilla y los azúcares hasta que estén esponjosos.',
      'Agregar los huevos, luego añadir la mezcla de harina.',
      'Revolver las chispas de chocolate. Colocar cucharadas redondeadas en bandejas para hornear sin engrasar.',
      'Hornear 9-11 minutos hasta que estén doradas.'
    ],
    categories: ['Cookies', 'Baked']
  },
  {
    id: 2,
    icon: '🎂',
    title: 'Pastel Red Velvet',
    time: '1 hora',
    servings: '12 porciones',
    ingredients: [
      '2½ tazas de harina para todo uso',
      '1½ tazas de azúcar',
      '1 cucharadita de bicarbonato de sodio',
      '1 cucharadita de cacao en polvo',
      '1½ tazas de aceite vegetal',
      '1 taza de suero de leche',
      '2 huevos grandes',
      '2 cucharadas de colorante rojo',
      '1 cucharadita de extracto de vainilla'
    ],
    instructions: [
      'Precalentar el horno a 350°F. Engrasar y enharinar dos moldes de 9 pulgadas.',
      'Mezclar los ingredientes secos en un bowl grande.',
      'Batir el aceite, suero de leche, huevos, colorante y vainilla.',
      'Combinar los ingredientes húmedos y secos. Verter en los moldes.',
      'Hornear 30-35 minutos. Enfriar y cubrir con glaseado de queso crema.'
    ],
    categories: ['Cakes', 'Baked', 'Preparation Method']
  },
  {
    id: 3,
    icon: '🥧',
    title: 'Pastel de Manzana',
    time: '1.5 horas',
    servings: '8 porciones',
    ingredients: [
      '2 masas para pastel (compradas o caseras)',
      '6-7 manzanas medianas, peladas y cortadas en rodajas',
      '¾ taza de azúcar',
      '2 cucharadas de harina para todo uso',
      '1 cucharadita de canela',
      '¼ cucharadita de nuez moscada',
      '2 cucharadas de mantequilla',
      '1 huevo, batido (para pintar)'
    ],
    instructions: [
      'Precalentar el horno a 425°F. Forrar el molde para pastel con una masa.',
      'Mezclar las manzanas con azúcar, harina, canela y nuez moscada.',
      'Llenar la masa con la mezcla de manzanas. Poner puntos de mantequilla.',
      'Cubrir con la masa superior, sellar los bordes y hacer cortes.',
      'Pintar con huevo batido. Hornear 45-50 minutos hasta que esté dorado.'
    ],
    categories: ['Pies & Tarts', 'Baked']
  },
  {
    id: 4,
    icon: '🧁',
    title: 'Cupcakes de Vainilla',
    time: '40 min',
    servings: '12 cupcakes',
    ingredients: [
      '1½ tazas de harina para todo uso',
      '1 taza de azúcar',
      '1½ cucharaditas de polvo de hornear',
      '½ cucharadita de sal',
      '½ taza de mantequilla, ablandada',
      '½ taza de leche',
      '2 huevos grandes',
      '2 cucharaditas de extracto de vainilla'
    ],
    instructions: [
      'Precalentar el horno a 350°F. Forrar el molde para muffins con papelitos.',
      'Batir juntos la harina, azúcar, polvo de hornear y sal.',
      'Batir la mantequilla hasta que esté cremosa. Agregar los huevos uno a la vez.',
      'Alternar agregando la mezcla de harina y la leche. Revolver la vainilla.',
      'Llenar los papelitos hasta ⅔. Hornear 18-20 minutos. Enfriar y glasear.'
    ],
    categories: ['Cupcakes', 'Baked']
  },
  {
    id: 5,
    icon: '🍫',
    title: 'Brownies de Chocolate',
    time: '45 min',
    servings: '16 cuadrados',
    ingredients: [
      '1 taza de mantequilla',
      '2 tazas de azúcar',
      '4 huevos grandes',
      '1 cucharadita de extracto de vainilla',
      '1 taza de harina para todo uso',
      '¾ taza de cacao en polvo',
      '½ cucharadita de polvo de hornear',
      '½ cucharadita de sal',
      '1 taza de chispas de chocolate (opcional)'
    ],
    instructions: [
      'Precalentar el horno a 350°F. Engrasar un molde de 9x13 pulgadas.',
      'Derretir la mantequilla y mezclar con azúcar hasta que esté suave.',
      'Batir los huevos y la vainilla.',
      'Revolver la harina, cacao, polvo de hornear y sal.',
      'Incorporar las chispas de chocolate. Verter en el molde y hornear 25-30 minutos.'
    ],
    categories: ['Chocolate', 'Baked']
  },
  {
    id: 6,
    icon: '🍓',
    title: 'Pastel de Queso con Fresas',
    time: '4 horas',
    servings: '12 porciones',
    ingredients: [
      '1½ tazas de migas de galletas graham',
      '⅓ taza de mantequilla, derretida',
      '3 paquetes (8 oz) de queso crema',
      '1 taza de azúcar',
      '3 huevos grandes',
      '1 cucharadita de extracto de vainilla',
      '2 tazas de fresas frescas',
      '¼ taza de mermelada de fresa'
    ],
    instructions: [
      'Mezclar las migas y la mantequilla. Presionar en un molde desmontable de 9 pulgadas.',
      'Batir el queso crema y el azúcar hasta que esté suave.',
      'Agregar los huevos uno a la vez, luego la vainilla.',
      'Verter sobre la base. Hornear a 325°F por 50-55 minutos.',
      'Enfriar completamente, luego cubrir con fresas y glaseado de mermelada.'
    ],
    categories: ['Cakes', 'Baked']
  },
  {
    id: 7,
    icon: '🍌',
    title: 'Plátanos Calientes con Canela en Sartén (Sin Huevos)',
    time: '10 min',
    servings: '2 porciones',
    ingredients: [
      '2 plátanos maduros, cortados a lo largo',
      '1 cucharada de aceite de coco o mantequilla de pasto',
      '½ cucharadita de canela molida',
      'Pizca de nuez moscada (opcional)',
      '1 cucharadita de miel cruda (opcional)'
    ],
    instructions: [
      'Calentar el aceite de coco en una sartén a fuego medio.',
      'Agregar las rodajas de plátano con el lado cortado hacia abajo.',
      'Espolvorear con canela y nuez moscada.',
      'Cocinar 2–3 minutos por lado hasta que estén caramelizados.',
      'Rociar ligeramente con miel si se desea y servir caliente.'
    ],
    categories: ['No Eggs', 'Stovetop', 'Sugar Free', 'Instant Desserts'],
    image: '/Caramelized-Bananas.jpg'
  },
  {
    id: 8,
    icon: '🍓',
    title: 'Helado de Coco y Bayas Sin Azúcar',
    time: '15 min',
    servings: '2 porciones',
    ingredients: [
      '2 plátanos maduros, cortados y congelados',
      '1 taza de bayas congeladas (fresas, arándanos o bayas mixtas)',
      '¼ taza de leche de coco entera (sin endulzar)',
      '½ cucharadita de extracto de vainilla (opcional, sin alcohol si se prefiere)',
      'Coberturas opcionales (todavía sin azúcar):',
      'Bayas frescas',
      'Copos de coco',
      'Nueces picadas'
    ],
    instructions: [
      'Congelar la fruta: Asegúrate de que las rodajas de plátano y las bayas estén completamente congeladas (al menos 3–4 horas o durante la noche).',
      'Licuar: Agregar los plátanos congelados, bayas, leche de coco y vainilla a una licuadora de alta potencia o procesador de alimentos.',
      'Procesar hasta que esté cremoso: Licuar, deteniéndose para raspar los lados según sea necesario, hasta que la mezcla esté suave y similar a un helado. Agregar 1–2 cucharadas de leche de coco solo si es necesario.',
      'Servir inmediatamente: Servir estilo soft-serve, o congelar durante 30 minutos para una textura más firme.',
      'Decorar y disfrutar: Cubrir con bayas frescas o copos de coco si se desea.'
    ],
    categories: ['Sugar Free', 'No Eggs', 'Blender / Food Processor', 'Chilled / Refrigerated'],
    image: '/Nice-Cream.jpg'
  }
];

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  subcategories?: Category[];
}

const preparationMethods: Category[] = [
  { id: 'No-Bake', name: 'Sin Hornear', icon: '❄️', description: 'Postres que no requieren horno ni horneado' },
  { id: 'Baked', name: 'Horneado', icon: '🔥', description: 'Postres cocinados en el horno' },
  { id: 'Stovetop', name: 'En Estufa', icon: '🍳', description: 'Postres preparados en la estufa' },
  { id: 'Blender / Food Processor', name: 'Licuadora / Procesador', icon: '🌀', description: 'Postres hechos con licuadora o procesador de alimentos' },
  { id: 'Chilled / Refrigerated', name: 'Refrigerado', icon: '🧊', description: 'Postres que necesitan ser enfriados o refrigerados' }
];

const categories: Category[] = [
  { id: 'all', name: 'Todas las Recetas', icon: '🍰', description: 'Ver todas las recetas de postres' },
  { id: 'Cakes', name: 'Pasteles', icon: '🍰', description: 'Pasteles de capas, bundt y planos' },
  { id: 'Cookies', name: 'Galletas', icon: '🍪', description: 'Galletas drop, de barra y cortadas' },
  { id: 'Pies & Tarts', name: 'Pasteles y Tartas', icon: '🥧', description: 'Pasteles de frutas, crema y tartas elegantes' },
  { id: 'Cupcakes', name: 'Cupcakes', icon: '🧁', description: 'Cupcakes glaseados en todos los sabores' },
  { id: 'Puddings & Custards', name: 'Pudines y Natillas', icon: '🍮', description: 'Postres cremosos y natillas elegantes' },
  { id: 'Chocolate', name: 'Chocolate', icon: '🍫', description: 'Postres y dulces ricos en chocolate' },
  { id: 'Preparation Method', name: 'Método de Preparación', icon: '👨‍🍳', description: 'Filtrar por técnica de cocción', subcategories: preparationMethods },
  { id: 'No Eggs', name: 'Sin Huevos', icon: '🥚', description: 'Postres sin huevos para alergias y preferencias dietéticas' },
  { id: 'Sugar Free', name: 'Sin Azúcar', icon: '🍯', description: 'Opciones de postres endulzados naturalmente y sin azúcar' },
  { id: 'Instant Desserts', name: 'Postres Instantáneos', icon: '⚡', description: 'Postres rápidos y fáciles listos en minutos' }
];

const galleryImages = [
  { src: '/Bday-one.jpeg', alt: 'Birthday Cake Creation One' },
  { src: '/Bday-two.jpeg', alt: 'Birthday Cake Creation Two' },
  { src: '/cupcake-box.jpeg', alt: 'Cupcake Box' },
  { src: '/cupcake-one.jpeg', alt: 'Cupcake Creation One' },
  { src: '/cupcake-platter.jpeg', alt: 'Cupcake Platter' },
  { src: '/flower-cake.jpeg', alt: 'Flower Cake' },
  { src: '/flower-cake1.jpeg', alt: 'Flower Cake One' },
  { src: '/flower-cake2.jpeg', alt: 'Flower Cake Two' },
  { src: '/Libro-cake.jpeg', alt: 'Libro Cake' },
  { src: '/navidad-postre.jpeg', alt: 'Navidad Postre' },
  { src: '/rainbow-one.jpeg', alt: 'Rainbow Creation One' },
  { src: '/rainbow-two.jpeg', alt: 'Rainbow Creation Two' }
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [aiDessertType, setAiDessertType] = useState<string>('');
  const [aiIngredients, setAiIngredients] = useState<string>('');
  const [aiDietaryNotes, setAiDietaryNotes] = useState<string>('');
  const [isGeneratingRecipe, setIsGeneratingRecipe] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);

  // Search function that searches through title, ingredients, instructions, and categories
  const searchRecipes = (query: string, recipeList: Recipe[]): Recipe[] => {
    if (!query.trim()) return recipeList;
    
    const lowerQuery = query.toLowerCase();
    return recipeList.filter(recipe => {
      // Search in title
      if (recipe.title.toLowerCase().includes(lowerQuery)) return true;
      
      // Search in ingredients
      if (recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery))) return true;
      
      // Search in instructions
      if (recipe.instructions.some(inst => inst.toLowerCase().includes(lowerQuery))) return true;
      
      // Search in categories
      if (recipe.categories.some(cat => cat.toLowerCase().includes(lowerQuery))) return true;
      
      return false;
    });
  };

  // Filter by category first, then by search query
  const categoryFilteredRecipes = selectedCategory === 'all' 
    ? recipes 
    : recipes.filter(recipe => recipe.categories.includes(selectedCategory));

  const filteredRecipes = searchRecipes(searchQuery, categoryFilteredRecipes);

  const handleCategoryClick = (categoryId: string, hasSubcategories?: boolean) => {
    if (hasSubcategories) {
      // Toggle expansion for parent category
      setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
    } else {
      // Select the category and filter recipes
      setSelectedCategory(categoryId);
      setExpandedCategory(null);
      // Smooth scroll to recipes section
      const recipesSection = document.getElementById('recipes-section');
      if (recipesSection) {
        recipesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSubcategoryClick = (subcategoryId: string) => {
    setSelectedCategory(subcategoryId);
    setExpandedCategory(null);
    // Smooth scroll to recipes section
    const recipesSection = document.getElementById('recipes-section');
    if (recipesSection) {
      recipesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Get all category IDs including subcategories for finding the name
  const getAllCategoryIds = (): { [key: string]: string } => {
    const categoryMap: { [key: string]: string } = {};
    categories.forEach(cat => {
      categoryMap[cat.id] = cat.name;
      if (cat.subcategories) {
        cat.subcategories.forEach(sub => {
          categoryMap[sub.id] = sub.name;
        });
      }
    });
    return categoryMap;
  };

  const categoryNameMap = getAllCategoryIds();

  const openLightbox = (index: number) => {
    setLightboxImage(index);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxImage === null) return;
    if (direction === 'prev') {
      setLightboxImage(lightboxImage === 0 ? galleryImages.length - 1 : lightboxImage - 1);
    } else {
      setLightboxImage(lightboxImage === galleryImages.length - 1 ? 0 : lightboxImage + 1);
    }
  };

  // Handle keyboard navigation in lightbox
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (lightboxImage === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
    if (e.key === 'ArrowRight') navigateLightbox('next');
  };

  const handleGenerateRecipe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsGeneratingRecipe(true);
    setAiError('');

    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          dessertType: aiDessertType,
          ingredients: aiIngredients,
          dietaryNotes: aiDietaryNotes,
          language: 'es'
        })
      });

      const data = (await response.json()) as GeneratedRecipeResponse & { error?: string };
      if (!response.ok) {
        setGeneratedRecipe(null);
        setAiError(data.error || 'No se pudo generar la receta en este momento.');
        return;
      }

      if (
        !data.title ||
        !Array.isArray(data.ingredients) ||
        !Array.isArray(data.instructions) ||
        !Array.isArray(data.categories)
      ) {
        setGeneratedRecipe(null);
        setAiError('La respuesta del modelo no tuvo el formato esperado.');
        return;
      }

      setGeneratedRecipe({
        id: Date.now(),
        icon: 'AI',
        title: data.title,
        time: data.time || 'N/A',
        servings: data.servings || 'N/A',
        ingredients: data.ingredients,
        instructions: data.instructions,
        categories: data.categories
      });
    } catch {
      setGeneratedRecipe(null);
      setAiError('Error de red. Intenta nuevamente.');
    } finally {
      setIsGeneratingRecipe(false);
    }
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo-section">
            <h1 className="main-title">🍰 La Dulce Vida By Lisbeth</h1>
            <p className="powered-by">Tu Libro de Postres Definitivo</p>
          </div>
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Buscar recetas, ingredientes, instrucciones..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                // Scroll to recipes section when searching
                if (e.target.value.trim()) {
                  setTimeout(() => {
                    const recipesSection = document.getElementById('recipes-section');
                    if (recipesSection) {
                      recipesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }, 100);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearchQuery('');
                }
              }}
            />
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-image-container">
              <img 
                src="/lisbeth-cake.jpg" 
                alt="Lisbeth holding a homemade carrot cake" 
                className="hero-image"
              />
            </div>
            <h2 className="tagline">Déjate Tentar por Postres Irresistibles</h2>
            <p className="tagline-subtitle">
              Descubre recetas deliciosas de pasteles, galletas, tartas y más. 
              Desde favoritos clásicos hasta toques modernos, satisface tu antojo dulce con nuestra colección curada.
            </p>
          </div>
        </div>
      </main>

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Generador de Recetas con AI</h2>
          <form onSubmit={handleGenerateRecipe} style={{ display: 'grid', gap: '12px', maxWidth: '720px', margin: '0 auto' }}>
            <input
              type="text"
              className="search-input"
              placeholder="Tipo de postre (ej: pastel, galletas, cheesecake)"
              value={aiDessertType}
              onChange={(e) => setAiDessertType(e.target.value)}
            />
            <input
              type="text"
              className="search-input"
              placeholder="Ingredientes deseados (separados por coma)"
              value={aiIngredients}
              onChange={(e) => setAiIngredients(e.target.value)}
            />
            <input
              type="text"
              className="search-input"
              placeholder="Notas dieteticas (ej: sin azucar, sin huevo)"
              value={aiDietaryNotes}
              onChange={(e) => setAiDietaryNotes(e.target.value)}
            />
            <button
              type="submit"
              className="category-card"
              style={{ maxWidth: '320px', margin: '0 auto' }}
              disabled={isGeneratingRecipe}
            >
              {isGeneratingRecipe ? 'Generando receta...' : 'Generar receta con AI'}
            </button>
          </form>

          {aiError && (
            <p style={{ textAlign: 'center', marginTop: '14px', color: '#c2185b', fontWeight: 600 }}>
              {aiError}
            </p>
          )}

          {generatedRecipe && (
            <div style={{ marginTop: '28px' }}>
              <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '24px' }}>
                Receta Generada
              </h3>
              <div className="recipe-cards">
                <div className="recipe-card">
                  <div className="recipe-icon">{generatedRecipe.icon}</div>
                  <h3>{generatedRecipe.title}</h3>
                  <div className="recipe-details">
                    <p className="recipe-time">Tiempo: {generatedRecipe.time}</p>
                    <p className="recipe-servings">Porciones: {generatedRecipe.servings}</p>
                  </div>
                  <div className="recipe-content">
                    <h4>Ingredientes:</h4>
                    <ul>
                      {generatedRecipe.ingredients.map((ingredient, idx) => (
                        <li key={idx}>{ingredient}</li>
                      ))}
                    </ul>
                    <h4>Instrucciones:</h4>
                    <ol>
                      {generatedRecipe.instructions.map((instruction, idx) => (
                        <li key={idx}>{instruction}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">Creaciones de Lisbeth</h2>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="gallery-item"
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="gallery-image"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <span className="gallery-icon">🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxImage !== null && (
        <div 
          className="lightbox" 
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={-1}
        >
          <button 
            className="lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Cerrar visor"
          >
            ×
          </button>
          <button 
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('prev');
            }}
            aria-label="Imagen anterior"
          >
            ‹
          </button>
          <button 
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('next');
            }}
            aria-label="Imagen siguiente"
          >
            ›
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={galleryImages[lightboxImage].src} 
              alt={galleryImages[lightboxImage].alt}
              className="lightbox-image"
            />
            <div className="lightbox-counter">
              {lightboxImage + 1} / {galleryImages.length}
            </div>
          </div>
        </div>
      )}

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Categorías de Recetas</h2>
          <div className="category-cards">
            {categories.map((category) => (
              <div key={category.id}>
                <div
                  className={`category-card ${selectedCategory === category.id ? 'active' : ''} ${expandedCategory === category.id ? 'expanded' : ''}`}
                  onClick={() => handleCategoryClick(category.id, !!category.subcategories)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCategoryClick(category.id, !!category.subcategories);
                    }
                  }}
                >
                  <div className="category-header">
                    <h3>{category.icon} {category.name}</h3>
                    {category.subcategories && (
                      <span className="expand-icon">{expandedCategory === category.id ? '▼' : '▶'}</span>
                    )}
                  </div>
                  <p>{category.description}</p>
                </div>
                {category.subcategories && expandedCategory === category.id && (
                  <div className="subcategory-cards">
                    {category.subcategories.map((subcategory) => (
                      <div
                        key={subcategory.id}
                        className={`subcategory-card ${selectedCategory === subcategory.id ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSubcategoryClick(subcategory.id);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            handleSubcategoryClick(subcategory.id);
                          }
                        }}
                      >
                        <h4>{subcategory.icon} {subcategory.name}</h4>
                        <p>{subcategory.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="recipes-section" className="recipes-section">
        <div className="container">
          <h2 className="section-title">
            {searchQuery 
              ? `Resultados de búsqueda${filteredRecipes.length > 0 ? ` (${filteredRecipes.length})` : ''}`
              : selectedCategory === 'all' 
                ? 'Featured Recipes' 
                : `${categoryNameMap[selectedCategory] || 'Selected'} Recipes`}
          </h2>
          {filteredRecipes.length === 0 ? (
            <div className="no-recipes">
              <p>
                {searchQuery 
                  ? `No se encontraron recetas que coincidan con "${searchQuery}". Intenta con otras palabras clave.`
                  : 'No recipes found in this category. More recipes coming soon!'}
              </p>
            </div>
          ) : (
            <div className="recipe-cards">
              {filteredRecipes.map((recipe) => (
                <div key={recipe.id} className="recipe-card">
                  {recipe.image && (
                    <div className="recipe-image-container">
                      <img 
                        src={recipe.image} 
                        alt={recipe.title} 
                        className="recipe-image"
                      />
                    </div>
                  )}
                  <div className="recipe-icon">{recipe.icon}</div>
                  <h3>{recipe.title}</h3>
                  <div className="recipe-details">
                    <p className="recipe-time">⏱️ {recipe.time}</p>
                    <p className="recipe-servings">👥 {recipe.servings}</p>
                  </div>
                  <div className="recipe-content">
                    <h4>Ingredientes:</h4>
                    <ul>
                      {recipe.ingredients.map((ingredient, idx) => (
                        <li key={idx}>{ingredient}</li>
                      ))}
                    </ul>
                    <h4>Instrucciones:</h4>
                    <ol>
                      {recipe.instructions.map((instruction, idx) => (
                        <li key={idx}>{instruction}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Dulce Delights Postres Cookbook. Made with ❤️ by Lisbeth Alvarado Rich.</p>
        </div>
      </footer>
    </>
  );
}
