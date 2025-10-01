from flask import Flask, render_template, request, flash
import os

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-secret-key')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/birds')
def birds():
    return render_template('birds.html')

@app.route('/games')
def games():
    return render_template('games.html')

@app.route('/facts')
def facts():
    return render_template('facts.html')

@app.route('/contacts', methods=['GET', 'POST'])
def contacts():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        message = request.form['message']
        flash(f'Дякуємо, {name}! Ваше повідомлення відправлено.')
        return render_template('contacts.html', success=True)
    return render_template('contacts.html')

if __name__ == '__main__':
    app.run(debug=True)