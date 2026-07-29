var fs = require('fs');
var Handlebars = require('handlebars');

Handlebars.registerHelper('formatDate', function(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
});

function render(resume) {
  (resume.publications || []).forEach(function(block) {
    block.highlights = block.highlights || [];
  });

  return Handlebars.compile(fs.readFileSync(__dirname + '/resume.hbs', 'utf-8'))({
    css: fs.readFileSync(__dirname + '/style.css', 'utf-8'),
    resume: resume
  });
}

module.exports = { render: render };
