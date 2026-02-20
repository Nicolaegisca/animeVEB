var MOVIES = [
    { title: 'Douluo Dalu Jiandao Chen Xin', img: 'img/Douluo Dalu Jiandao Chen Xin.jpg', genre: 'Action,Fantasy', year: '2026', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: 'Douluo Dalu Jiandao Chen Xin.html', category: 'Anime' },
    { title: 'Fatestrange Fake', img: 'img/Fatestrange Fake.jpg', genre: 'Action,Supernatural', year: '2026', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' },
    { title: 'Guangyin Zhi Wai', img: 'img/Guangyin Zhi Wai.png', genre: 'Romance,Drama', year: '2025', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' },
    { title: 'Jigokuraku', img: 'img/Jigokuraku.jpg', genre: 'Action,Fantasy', year: '2025', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' },
    { title: 'Jujutsu Kaisen Shimetsu Kaiyuu - Zenpen', img: 'img/Jujutsu Kaisen Shimetsu Kaiyuu - Zenpen.jpg', genre: 'Action,Fantasy', year: '2024', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' },
    { title: 'Trigun Stargaze', img: 'img/Trigun Stargaze.jpg', genre: 'Action,Sci-Fi', year: '2024', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' },
    { title: 'Yuusha Party wo Oidasareta Kiyoubinbou', img: 'img/Yuusha Party wo Oidasareta Kiyoubinbou.jpg', genre: 'Action,Adventure', year: '2023', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.', page: '#', category: 'Anime' }
];

function getUrlParams() {
    var params = new URLSearchParams(window.location.search);
    return {
        genre: params.get('genre') || '',
        year: params.get('year') || '',
        category: params.get('category') || '',
        search: (params.get('search') || '').trim()
    };
}

function movieMatchesFilter(movie, params) {
    if (params.genre) {
        var genres = movie.genre.split(',');
        var hasGenre = false;
        for (var i = 0; i < genres.length; i++) {
            if (genres[i].trim() === params.genre) {
                hasGenre = true;
                break;
            }
        }
        if (!hasGenre) return false;
    }
    if (params.year && movie.year !== params.year) return false;
    if (params.category && movie.category !== params.category) return false;
    if (params.search) {
        var searchLower = params.search.toLowerCase();
        var titleMatch = movie.title.toLowerCase().indexOf(searchLower) !== -1;
        var genreMatch = movie.genre.toLowerCase().indexOf(searchLower) !== -1;
        var descMatch = movie.description.toLowerCase().indexOf(searchLower) !== -1;
        if (!titleMatch && !genreMatch && !descMatch) return false;
    }
    return true;
}

function createMovieCard(movie) {
    var genreDisplay = movie.genre.replace(/,/g, ' · ');

    var card = document.createElement('div');
    card.className = 'movie-list-item';

    card.innerHTML = '<img class="movie-list-item-img" src="' + movie.img + '" alt="' + movie.title + '">' +
        '<span class="movie-list-item-title">' + movie.title + '</span>' +
        '<span class="movie-list-item-genre">' + genreDisplay + '</span>' +
        '<span class="movie-list-item-date">Released: ' + movie.year + '</span>' +
        '<p class="movie-list-item-description">' + movie.description + '</p>';

    if (movie.page && movie.page !== '#') {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function () {
            window.location.href = movie.page;
        });
    }

    return card;
}

function init() {
    var listElement = document.getElementById('browse-movie-list');
    var titleElement = document.getElementById('movie-list-title');
    
    if (!listElement || !titleElement) return;

    var params = getUrlParams();
    var filteredMovies = [];

    for (var i = 0; i < MOVIES.length; i++) {
        if (movieMatchesFilter(MOVIES[i], params)) {
            filteredMovies.push(MOVIES[i]);
        }
    }

    listElement.innerHTML = '';
    for (var j = 0; j < filteredMovies.length; j++) {
        listElement.appendChild(createMovieCard(filteredMovies[j]));
    }

    if (params.search) {
        titleElement.textContent = filteredMovies.length > 0 ? 'Results for "' + params.search + '"' : 'No results for "' + params.search + '"';
    } else if (params.genre) {
        titleElement.textContent = filteredMovies.length > 0 ? params.genre + ' Anime' : 'No ' + params.genre + ' anime found';
    } else if (params.year) {
        titleElement.textContent = filteredMovies.length > 0 ? params.year + ' Releases' : 'No releases in ' + params.year;
    } else if (params.category) {
        titleElement.textContent = filteredMovies.length > 0 ? params.category : 'No ' + params.category + ' found';
    } else {
        titleElement.textContent = 'All Anime';
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
