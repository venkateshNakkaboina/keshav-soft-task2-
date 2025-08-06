const gulp = require('gulp');
const handlebars = require('gulp-compile-handlebars');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

function buildPages(done) {
  const pages = ['index', 'about', 'contact'];
  pages.forEach((page) => {
    let data = {
      title: `${page.charAt(0).toUpperCase() + page.slice(1)} - Venkatesh`,
      home: page === 'index',
      about: page === 'about',
      contact: page === 'contact'
    };
    gulp.src(`src/templates/pages/${page}.hbs`)
      .pipe(handlebars(data, {
        ignorePartials: false,
        batch: ['src/templates/partials'],
        helpers: {}
      }))
      .pipe(rename(`${page}.html`))
      .pipe(gulp.dest('dist'));
  });
  done();
}

function serve() {
  browserSync.init({ server: './dist' });
  gulp.watch('src/templates/**/*', buildPages).on('change', browserSync.reload);
}

exports.default = gulp.series(buildPages, serve);
