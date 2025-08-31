const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const cleanCSS = require('gulp-clean-css');

// Tarefa para compilar SASS
function compileSass() {
    return gulp.src('src/scss/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cleanCSS())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/css/'));
}

// Tarefa para comprimir JavaScript
function compressJS() {
    return gulp.src('src/js/**/*.js')
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/js/'));
}

// Tarefa para comprimir imagens
function compressImages() {
    return gulp.src('images/**/*')  
        .pipe(imagemin([
            imagemin.mozjpeg({quality: 80}),
            imagemin.optipng({optimizationLevel: 2})
        ]))
        .pipe(gulp.dest('dist/images/'));
}

// Exportar tarefas
exports.sass = compileSass;
exports.js = compressJS;
exports.images = compressImages;

// Tarefa padrão
exports.default = gulp.parallel(compileSass, compressJS, compressImages);