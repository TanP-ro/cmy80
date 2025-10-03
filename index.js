document.addEventListener('DOMContentLoaded', () => {
    // Бургер меню
    const burgerBtn = document.querySelector('.header__burger');
    const navMenu = document.querySelector('.main-nav');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('main-nav--active');
    });

    // Плавная прокрутка при клике по меню
    const navLinks = document.querySelectorAll('.main-nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                // Обновляем URL
                history.pushState(null, null, `#${targetId}`);
                // Обновляем активный пункт меню
                updateActiveLink(targetId);
            }

            // Закрыть меню, если оно открыто
            if (navMenu.classList.contains('main-nav--active')) {
                navMenu.classList.remove('main-nav--active');
            }
        });
    });

    // Обновление активной ссылки по текущей секции
    const sections = document.querySelectorAll('section[id]');
    const sectionIdToNavLink = {};

    // Создаем карту для быстрого поиска
    navLinks.forEach(link => {
        const href = link.getAttribute('href').substring(1);
        sectionIdToNavLink[href] = link;
    });

    function updateActiveLink(currentId) {
        // Удаляем активный класс у всех
        Object.values(sectionIdToNavLink).forEach(link => {
            link.classList.remove('main-nav__link--active');
        });
        // Добавляем активный класс текущему
        if (sectionIdToNavLink[currentId]) {
            sectionIdToNavLink[currentId].classList.add('main-nav__link--active');
        }
    }

    // Обновляем активную секцию при прокрутке
    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                currentSectionId = section.id;
            }
        });

        if (currentSectionId) {
            // Обновляем URL без перезагрузки
            if (location.hash !== `#${currentSectionId}`) {
                history.replaceState(null, null, `#${currentSectionId}`);
            }
            // Обновляем активную ссылку
            updateActiveLink(currentSectionId);
        }
    });

    // При загрузке страницы, если есть хэш, прокрутить к нему
    if (location.hash) {
        const targetId = location.hash.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            // Обновляем активный пункт меню
            updateActiveLink(targetId);
        }
    }
});

document.querySelectorAll('.slider').forEach(slider => {
    const slidesContainer = slider.querySelector('.slides');
    const images = slidesContainer.children;
    const prevBtn = slider.querySelector('.slider__prev');
    const nextBtn = slider.querySelector('.slider__next');

    let currentIndex = 0;

    const showSlide = (index) => {
        if (index >= images.length) index = 0;
        if (index < 0) index = images.length - 1;
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
    };

    prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
    });

    // Изначально показываем первый слайд
    showSlide(0);
});

document.querySelectorAll('.project-card').forEach(card => {
  const itemId = card.dataset.id;

  if (!localStorage.getItem(`likes-${itemId}`)) {
    localStorage.setItem(`likes-${itemId}`, '0');
  }
  if (!localStorage.getItem(`views-${itemId}`)) {
    localStorage.setItem(`views-${itemId}`, '0');
  }
  if (!localStorage.getItem(`rating-${itemId}`)) {
    localStorage.setItem(`rating-${itemId}`, '0.0');
  }

  // Обновляем отображение
  updateDisplay(itemId);
});

// function updateDisplay(itemId) {
//   // Ищем элементы с классами и data-id
//   const likesSpan = document.querySelector(`.likes-count[data-id="${itemId}"]`);
//   const viewsSpan = document.querySelector(`.views-count[data-id="${itemId}"]`);
//   const ratingSpan = document.querySelector(`.rating-count[data-id="${itemId}"]`);

//   if (likesSpan)
//     likesSpan.textContent = localStorage.getItem(`likes-${itemId}`);
//   if (viewsSpan)
//     viewsSpan.textContent = localStorage.getItem(`views-${itemId}`);
//   if (ratingSpan)
//     ratingSpan.textContent = localStorage.getItem(`rating-${itemId}`);
// }

// // Обработчики лайков
// document.querySelectorAll('.like-button').forEach(btn => {
//   btn.addEventListener('click', () => {
//     const itemId = btn.dataset.id;
//     let likes = parseInt(localStorage.getItem(`likes-${itemId}`), 10) || 0;
//     likes++;
//     localStorage.setItem(`likes-${itemId}`, likes.toString());
//     updateDisplay(itemId);
//   });
// });

// // Обработчики просмотров
// document.querySelectorAll('.project-card').forEach(card => {
//   const itemId = card.dataset.id;
//   const viewsSpan = document.querySelector(`.views-count[data-id="${itemId}"]`);
//   let viewsCount = parseInt(localStorage.getItem(`views-${itemId}`), 10) || 0;
//   if (viewsSpan) viewsSpan.textContent = viewsCount;

//   card.addEventListener('mouseenter', () => {
//     viewsCount++;
//     localStorage.setItem(`views-${itemId}`, viewsCount.toString());
//     if (viewsSpan) viewsSpan.textContent = viewsCount;
//   });
// });

// // Обработчик рейтинга
// document.querySelectorAll('.star-button').forEach(btn => {
//   btn.addEventListener('click', () => {
//     const itemId = btn.dataset.id;
//     let rating = parseFloat(localStorage.getItem(`rating-${itemId}`)) || 0;
//     rating = Math.min((parseFloat(rating) + 0.1).toFixed(1), 5);
//     localStorage.setItem(`rating-${itemId}`, rating.toString());
//     updateDisplay(itemId);
//   });
// });
// для обнуления разработчику показателей пользователей, функция для разработчика
// function resetAnalyticsData() {
//   // Получаем все ключи в localStorage
//   for (let i = 0; i < localStorage.length; i++) {
//     const key = localStorage.key(i);
//     // Проверяем, что ключ относится к нашим данным
//     if (key.startsWith('likes-') || key.startsWith('views-') || key.startsWith('rating-')) {
//       localStorage.setItem(key, '0'); // или localStorage.removeItem(key) для полного удаления
//     }
//   }
//   // Обновляем отображение для всех элементов
//   document.querySelectorAll('.project-card').forEach(card => {
//     const itemId = card.dataset.id;
//     updateDisplay(itemId);
//   });
// }