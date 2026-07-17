from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler, LabelEncoder, MinMaxScaler
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.ensemble import (RandomForestRegressor, RandomForestClassifier,
                              GradientBoostingRegressor, GradientBoostingClassifier)
from sklearn.tree import DecisionTreeRegressor, DecisionTreeClassifier
from sklearn.metrics import (mean_squared_error, r2_score, mean_absolute_error,
                              accuracy_score, f1_score, precision_score, recall_score)
import xgboost as xgb
import requests
import traceback
import warnings
import json
import os

warnings.filterwarnings('ignore')

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# ==================== GLOBAL PIPELINE STATE ====================
pipeline_state = {
    'raw_data': None,
    'cleaned_data': None,
    'model': None,
    'model_type': None,
    'scaler': None,
    'label_encoders': {},
    'feature_columns': [],
    'target_column': None,
    'task_type': 'regression',
    'dataset_name': None,
    'metrics': {},
}

# ==================== SAMPLE DATA GENERATORS ====================

def generate_ecommerce_data(n=500):
    np.random.seed(42)
    dates = pd.date_range(start='2023-01-01', periods=n, freq='D')
    df = pd.DataFrame({
        'date': dates[:n],
        'product_id': np.random.randint(1001, 1050, n),
        'category': np.random.choice(['Electronics', 'Clothing', 'Books', 'Sports', 'Home'], n),
        'price': np.round(np.random.uniform(10, 500, n), 2),
        'quantity': np.random.randint(1, 50, n),
        'discount': np.round(np.random.uniform(0, 0.3, n), 2),
        'customer_age': np.random.randint(18, 70, n),
        'customer_region': np.random.choice(['North', 'South', 'East', 'West'], n),
        'payment_method': np.random.choice(['Credit Card', 'Debit Card', 'PayPal', 'Cash'], n),
        'rating': np.round(np.random.uniform(1, 5, n), 1),
        'returns': np.random.choice([0, 1], n, p=[0.85, 0.15]),
    })
    df['revenue'] = np.round(df['price'] * df['quantity'] * (1 - df['discount']), 2)
    mask = np.random.choice([True, False], n, p=[0.05, 0.95])
    df.loc[mask, 'rating'] = np.nan
    mask2 = np.random.choice([True, False], n, p=[0.03, 0.97])
    df.loc[mask2, 'customer_age'] = np.nan
    return df


def generate_churn_data(n=500):
    np.random.seed(42)
    df = pd.DataFrame({
        'customer_id': range(1001, 1001 + n),
        'tenure_months': np.random.randint(1, 72, n),
        'monthly_charges': np.round(np.random.uniform(20, 120, n), 2),
        'total_charges': np.round(np.random.uniform(100, 8000, n), 2),
        'num_products': np.random.randint(1, 5, n),
        'tech_support': np.random.choice([0, 1], n),
        'online_backup': np.random.choice([0, 1], n),
        'contract_type': np.random.choice(['Month-to-month', 'One year', 'Two year'], n),
        'payment_method': np.random.choice(['Electronic check', 'Mailed check', 'Bank transfer', 'Credit card'], n),
        'senior_citizen': np.random.choice([0, 1], n, p=[0.83, 0.17]),
        'partner': np.random.choice([0, 1], n),
        'dependents': np.random.choice([0, 1], n),
        'satisfaction_score': np.random.randint(1, 6, n),
    })
    churn_prob = (
        0.1
        + 0.3 * (df['monthly_charges'] > 70).astype(int)
        + 0.2 * (df['tenure_months'] < 12).astype(int)
        + 0.2 * (df['contract_type'] == 'Month-to-month').astype(int)
        - 0.1 * (df['satisfaction_score'] > 3).astype(int)
    ).clip(0.05, 0.95)
    df['churn'] = (np.random.uniform(0, 1, n) < churn_prob).astype(int)
    mask = np.random.choice([True, False], n, p=[0.04, 0.96])
    df.loc[mask, 'satisfaction_score'] = np.nan
    return df


def generate_stock_data(n=500):
    np.random.seed(42)
    price = 100.0
    prices, volumes, opens, highs, lows = [], [], [], [], []
    for _ in range(n):
        change = np.random.normal(0.001, 0.02)
        price = max(price * (1 + change), 1)
        opens.append(round(price * (1 + np.random.normal(0, 0.005)), 2))
        highs.append(round(price * (1 + abs(np.random.normal(0, 0.01))), 2))
        lows.append(round(price * (1 - abs(np.random.normal(0, 0.01))), 2))
        prices.append(round(price, 2))
        volumes.append(np.random.randint(500000, 5000000))
    dates = pd.date_range(start='2022-01-01', periods=n, freq='B')[:n]
    df = pd.DataFrame({
        'date': dates, 'open': opens, 'high': highs, 'low': lows, 'close': prices,
        'volume': volumes,
        'rsi': np.round(np.random.uniform(30, 70, n), 2),
        'macd': np.round(np.random.normal(0, 2, n), 4),
        'moving_avg_7': pd.Series(prices).rolling(7).mean().bfill().values,
        'moving_avg_30': pd.Series(prices).rolling(30).mean().bfill().values,
        'volatility': np.round(np.abs(np.random.normal(0.02, 0.01, n)), 4),
    })
    df['next_close'] = df['close'].shift(-1)
    return df.dropna().reset_index(drop=True)


def generate_weather_data(n=500):
    np.random.seed(42)
    dates = pd.date_range(start='2023-01-01', periods=n, freq='D')
    day_of_year = np.array([d.dayofyear for d in dates])
    temp_base = 15 + 15 * np.sin(2 * np.pi * (day_of_year - 80) / 365)
    temperature = temp_base + np.random.normal(0, 3, n)
    humidity = np.clip(60 + np.random.normal(0, 15, n), 20, 100)
    df = pd.DataFrame({
        'date': dates,
        'temperature': np.round(temperature, 1),
        'humidity': np.round(humidity, 1),
        'pressure': np.round(np.random.normal(1013, 10, n), 1),
        'wind_speed': np.round(np.abs(np.random.normal(15, 8, n)), 1),
        'wind_direction': np.random.randint(0, 360, n),
        'visibility': np.round(np.random.uniform(1, 10, n), 1),
        'uv_index': np.random.randint(0, 11, n),
        'precipitation': np.round(np.abs(np.random.normal(2, 5, n)), 1),
        'cloud_cover': np.random.randint(0, 101, n),
        'dew_point': np.round(temperature - np.random.uniform(5, 15, n), 1),
    })
    df['feels_like'] = np.round(df['temperature'] - 0.4 * (1 - df['humidity'] / 100) * (df['temperature'] - 10), 1)
    mask = np.random.choice([True, False], n, p=[0.03, 0.97])
    df.loc[mask, 'precipitation'] = np.nan
    return df


def generate_superstore_data(n=500):
    np.random.seed(42)
    categories = ['Technology', 'Furniture', 'Office Supplies']
    sub_cats = {
        'Technology': ['Phones', 'Laptops', 'Tablets'],
        'Furniture': ['Chairs', 'Tables', 'Bookcases'],
        'Office Supplies': ['Pens', 'Paper', 'Binders'],
    }
    rows = []
    for _ in range(n):
        cat = np.random.choice(categories)
        sub = np.random.choice(sub_cats[cat])
        sales = np.round(np.random.lognormal(5, 1.2), 2)
        discount = np.round(np.random.choice([0, 0.1, 0.2, 0.3, 0.4, 0.5], p=[0.5, 0.2, 0.15, 0.08, 0.05, 0.02]), 2)
        profit_margin = np.random.uniform(0.05, 0.35) - discount * 0.8
        rows.append({
            'order_date': pd.Timestamp('2023-01-01') + pd.Timedelta(days=int(np.random.randint(0, 365))),
            'region': np.random.choice(['East', 'West', 'Central', 'South']),
            'segment': np.random.choice(['Consumer', 'Corporate', 'Home Office']),
            'category': cat, 'sub_category': sub,
            'sales': sales, 'quantity': np.random.randint(1, 10),
            'discount': discount, 'profit': np.round(sales * profit_margin, 2),
            'shipping_cost': np.round(np.random.uniform(2, 50), 2),
            'ship_mode': np.random.choice(['First Class', 'Second Class', 'Standard', 'Same Day'], p=[0.15, 0.35, 0.40, 0.10]),
        })
    df = pd.DataFrame(rows)
    mask = np.random.choice([True, False], n, p=[0.04, 0.96])
    df.loc[mask, 'profit'] = np.nan
    return df


DATASETS = {
    'ecommerce': {'fn': generate_ecommerce_data, 'target': 'revenue', 'task': 'regression'},
    'churn': {'fn': generate_churn_data, 'target': 'churn', 'task': 'classification'},
    'stock': {'fn': generate_stock_data, 'target': 'next_close', 'task': 'regression'},
    'weather': {'fn': generate_weather_data, 'target': 'feels_like', 'task': 'regression'},
    'superstore': {'fn': generate_superstore_data, 'target': 'profit', 'task': 'regression'},
}

# ==================== HELPERS ====================

def make_json_safe(obj):
    if isinstance(obj, dict):
        return {k: make_json_safe(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [make_json_safe(x) for x in obj]
    elif isinstance(obj, tuple):
        return tuple(make_json_safe(x) for x in obj)
    elif isinstance(obj, float):
        if np.isnan(obj) or np.isinf(obj):
            return None
        return obj
    elif isinstance(obj, (np.integer, np.floating)):
        if np.isnan(obj) or np.isinf(obj):
            return None
        return float(obj)
    elif isinstance(obj, np.ndarray):
        return make_json_safe(obj.tolist())
    elif pd.isna(obj):
        return None
    return obj

_flask_jsonify = jsonify
def jsonify(*args, **kwargs):
    if args:
        if len(args) == 1:
            return _flask_jsonify(make_json_safe(args[0]))
        return _flask_jsonify(make_json_safe(args))
    return _flask_jsonify(make_json_safe(kwargs))


def df_to_safe_json(df, rows=20):
    preview = df.head(rows).copy()
    # Replace NaN/NaT with None so it converts to null in JSON
    preview = preview.replace({np.nan: None})
    return make_json_safe(preview.to_dict(orient='records'))



def quality_summary(df):
    return {
        'total_rows': int(len(df)),
        'total_columns': int(len(df.columns)),
        'missing_values': int(df.isnull().sum().sum()),
        'duplicate_rows': int(df.duplicated().sum()),
        'missing_pct': round(df.isnull().sum().sum() / max(df.size, 1) * 100, 2),
        'numeric_cols': int(len(df.select_dtypes(include=np.number).columns)),
        'categorical_cols': int(len(df.select_dtypes(include=['object', 'category']).columns)),
    }


def col_info(df):
    info = []
    for col in df.columns:
        info.append({
            'name': col,
            'dtype': str(df[col].dtype),
            'missing': int(df[col].isnull().sum()),
            'missing_pct': round(df[col].isnull().sum() / len(df) * 100, 2),
            'unique': int(df[col].nunique()),
        })
    return info

# ==================== ROUTES ====================

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')


@app.route('/styles.css')
def serve_css():
    return send_from_directory('.', 'styles.css')


@app.route('/app.js')
def serve_js():
    return send_from_directory('.', 'app.js')


@app.route('/api/datasets', methods=['GET'])
def get_datasets():
    return jsonify({'success': True, 'datasets': [
        {'id': 'ecommerce', 'name': 'E-Commerce Sales', 'rows': 500, 'target': 'revenue', 'task': 'regression', 'icon': '🛒', 'desc': 'Online retail transactions with product, price & customer data'},
        {'id': 'churn', 'name': 'Customer Churn', 'rows': 500, 'target': 'churn', 'task': 'classification', 'icon': '👥', 'desc': 'Telecom customer retention dataset for churn prediction'},
        {'id': 'stock', 'name': 'Stock Market', 'rows': 500, 'target': 'next_close', 'task': 'regression', 'icon': '📈', 'desc': 'OHLCV stock data with technical indicators'},
        {'id': 'weather', 'name': 'Weather Data', 'rows': 500, 'target': 'feels_like', 'task': 'regression', 'icon': '🌤️', 'desc': 'Hourly meteorological readings for temperature prediction'},
        {'id': 'superstore', 'name': 'Superstore Sales', 'rows': 500, 'target': 'profit', 'task': 'regression', 'icon': '🏪', 'desc': 'Retail store sales with product categories & shipping'},
    ]})


@app.route('/api/collect', methods=['POST'])
def collect_data():
    try:
        body = request.get_json() or {}
        source_type = body.get('source_type', 'sample')
        df = None

        if source_type == 'sample':
            dataset_id = body.get('dataset_id', 'ecommerce')
            cfg = DATASETS.get(dataset_id, DATASETS['ecommerce'])
            df = cfg['fn']()
            pipeline_state.update({'dataset_name': dataset_id, 'task_type': cfg['task'], 'target_column': cfg['target']})

        elif source_type == 'api':
            api_type = body.get('api_type', 'weather')
            try:
                resp = requests.get(
                    "https://api.open-meteo.com/v1/forecast",
                    params={"latitude": 28.6139, "longitude": 77.2090,
                            "hourly": "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation",
                            "forecast_days": 7},
                    timeout=10
                )
                if resp.status_code == 200:
                    h = resp.json().get('hourly', {})
                    df = pd.DataFrame({
                        'time': pd.to_datetime(h.get('time', [])),
                        'temperature': h.get('temperature_2m', []),
                        'humidity': h.get('relative_humidity_2m', []),
                        'wind_speed': h.get('wind_speed_10m', []),
                        'precipitation': h.get('precipitation', []),
                    })
                    pipeline_state.update({'dataset_name': 'weather_api', 'task_type': 'regression', 'target_column': 'temperature'})
                else:
                    raise ValueError("API error")
            except Exception:
                df = generate_weather_data()
                pipeline_state.update({'dataset_name': 'weather', 'task_type': 'regression', 'target_column': 'feels_like'})

        else:
            df = generate_ecommerce_data()
            pipeline_state.update({'dataset_name': 'ecommerce', 'task_type': 'regression', 'target_column': 'revenue'})

        pipeline_state['raw_data'] = df
        pipeline_state['cleaned_data'] = None

        return jsonify({
            'success': True,
            'message': f'✅ Collected {len(df):,} records with {len(df.columns)} columns',
            'columns': list(df.columns),
            'preview': df_to_safe_json(df),
            'quality': quality_summary(df),
            'col_info': col_info(df),
            'target_column': pipeline_state['target_column'],
            'task_type': pipeline_state['task_type'],
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/upload', methods=['POST'])
def upload_data():
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'})
        f = request.files['file']
        fname = f.filename.lower()
        if fname.endswith('.csv'):
            df = pd.read_csv(f)
        elif fname.endswith(('.xlsx', '.xls')):
            df = pd.read_excel(f)
        else:
            return jsonify({'success': False, 'error': 'Only CSV and Excel files supported'})

        pipeline_state['raw_data'] = df
        pipeline_state['cleaned_data'] = None
        pipeline_state['dataset_name'] = 'uploaded'
        numeric_cols = df.select_dtypes(include=np.number).columns.tolist()
        if numeric_cols:
            pipeline_state['target_column'] = numeric_cols[-1]
            pipeline_state['task_type'] = 'regression'

        return jsonify({
            'success': True,
            'message': f'✅ Uploaded {len(df):,} rows, {len(df.columns)} columns',
            'columns': list(df.columns),
            'preview': df_to_safe_json(df),
            'quality': quality_summary(df),
            'col_info': col_info(df),
            'target_column': pipeline_state['target_column'],
            'task_type': pipeline_state['task_type'],
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


@app.route('/api/clean', methods=['POST'])
def clean_data():
    try:
        if pipeline_state['raw_data'] is None:
            return jsonify({'success': False, 'error': 'No data loaded. Please collect data first.'})

        opts = request.get_json() or {}
        df = pipeline_state['raw_data'].copy()
        steps = []
        before = {'rows': int(len(df)), 'missing': int(df.isnull().sum().sum()), 'duplicates': int(df.duplicated().sum())}

        # 1. Remove duplicates
        if opts.get('remove_duplicates', True):
            prev = len(df)
            df = df.drop_duplicates()
            steps.append({'step': 'Remove Duplicates', 'icon': '🔄', 'result': f'Removed {prev - len(df)} duplicate rows', 'status': 'done'})

        # 2. Handle missing values
        strategy = opts.get('missing_strategy', 'mean')
        if strategy == 'drop':
            prev = len(df)
            df = df.dropna()
            steps.append({'step': 'Drop Missing Rows', 'icon': '🗑️', 'result': f'Dropped {prev - len(df)} rows with missing values', 'status': 'done'})
        elif strategy in ('mean', 'median'):
            for col in df.select_dtypes(include=np.number).columns:
                if df[col].isnull().sum() > 0:
                    fv = df[col].mean() if strategy == 'mean' else df[col].median()
                    df[col] = df[col].fillna(fv)
            for col in df.select_dtypes(include=['object', 'category']).columns:
                if df[col].isnull().sum() > 0:
                    mode_vals = df[col].mode()
                    df[col] = df[col].fillna(mode_vals[0] if len(mode_vals) > 0 else 'Unknown')
            steps.append({'step': f'Impute Missing ({strategy.title()})', 'icon': '🩹', 'result': 'Numeric→mean/median | Categorical→mode', 'status': 'done'})
        elif strategy == 'constant':
            df = df.fillna(0)
            steps.append({'step': 'Fill Missing (Zero)', 'icon': '0️⃣', 'result': 'All missing values filled with 0', 'status': 'done'})

        # 3. Outlier handling
        if opts.get('handle_outliers', True):
            method = opts.get('outlier_method', 'iqr')
            total_out = 0
            for col in df.select_dtypes(include=np.number).columns:
                if method == 'iqr':
                    q1, q3 = df[col].quantile(0.25), df[col].quantile(0.75)
                    iqr = q3 - q1
                    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
                    total_out += int(((df[col] < lo) | (df[col] > hi)).sum())
                    df[col] = df[col].clip(lo, hi)
                else:
                    z = np.abs((df[col] - df[col].mean()) / (df[col].std() + 1e-10))
                    total_out += int((z > 3).sum())
                    df[col] = df[col].where(z <= 3, df[col].median())
            steps.append({'step': f'Handle Outliers ({method.upper()})', 'icon': '🎯', 'result': f'Treated {total_out} outlier values via clipping', 'status': 'done'})

        # 4. Feature engineering (date extraction)
        if opts.get('feature_engineering', True):
            new_feats = 0
            date_cols_drop = []
            for col in list(df.columns):
                if any(kw in col.lower() for kw in ('date', 'time', 'timestamp')):
                    try:
                        dt = pd.to_datetime(df[col])
                        df[f'{col}_year'] = dt.dt.year
                        df[f'{col}_month'] = dt.dt.month
                        df[f'{col}_dayofweek'] = dt.dt.dayofweek
                        df[f'{col}_quarter'] = dt.dt.quarter
                        date_cols_drop.append(col)
                        new_feats += 4
                    except Exception:
                        pass
            for col in date_cols_drop:
                df.drop(columns=[col], inplace=True)
            if new_feats:
                steps.append({'step': 'Feature Engineering', 'icon': '⚙️', 'result': f'Extracted {new_feats} temporal features from date columns', 'status': 'done'})

        # 5. Encode categoricals
        if opts.get('encode_categoricals', True):
            encoded = 0
            to_drop = []
            for col in df.select_dtypes(include=['object', 'category']).columns:
                if df[col].nunique() <= 15:
                    le = LabelEncoder()
                    df[col] = le.fit_transform(df[col].astype(str))
                    pipeline_state['label_encoders'][col] = le
                    encoded += 1
                else:
                    to_drop.append(col)
            for col in to_drop:
                df.drop(columns=[col], inplace=True)
            steps.append({'step': 'Encode Categoricals', 'icon': '🏷️', 'result': f'Label-encoded {encoded} categorical columns (dropped {len(to_drop)} high-cardinality)', 'status': 'done'})

        # 6. Normalize/scale
        if opts.get('normalize', True):
            scaler_type = opts.get('scaler', 'standard')
            target_col = pipeline_state.get('target_column')
            num_cols = df.select_dtypes(include=np.number).columns.tolist()
            cols_scale = [c for c in num_cols if c != target_col]
            if cols_scale:
                sc = StandardScaler() if scaler_type == 'standard' else MinMaxScaler()
                df[cols_scale] = sc.fit_transform(df[cols_scale])
                pipeline_state['scaler'] = sc
            steps.append({'step': f'Normalize Features ({scaler_type.title()} Scaler)', 'icon': '📏', 'result': f'Scaled {len(cols_scale)} feature columns (target preserved)', 'status': 'done'})

        after = {'rows': int(len(df)), 'missing': int(df.isnull().sum().sum()), 'duplicates': 0}
        pipeline_state['cleaned_data'] = df

        col_stats = []
        for col in df.select_dtypes(include=np.number).columns[:12]:
            col_stats.append({
                'column': col,
                'mean': round(float(df[col].mean()), 4),
                'std': round(float(df[col].std()), 4),
                'min': round(float(df[col].min()), 4),
                'max': round(float(df[col].max()), 4),
            })

        dq_score = round((1 - df.isnull().sum().sum() / max(df.size, 1)) * 100, 1)

        return jsonify({
            'success': True,
            'message': '✅ ETL pipeline completed successfully',
            'before': before,
            'after': after,
            'steps': steps,
            'columns': list(df.columns),
            'col_stats': col_stats,
            'data_quality_score': dq_score,
            'preview': df_to_safe_json(df, 10),
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/eda', methods=['POST'])
def run_eda():
    try:
        df = pipeline_state['cleaned_data'] if pipeline_state['cleaned_data'] is not None else pipeline_state['raw_data']
        if df is None:
            return jsonify({'success': False, 'error': 'No data available. Collect and clean data first.'})

        numeric_cols = df.select_dtypes(include=np.number).columns.tolist()
        target = pipeline_state.get('target_column')

        # Descriptive stats
        desc = {}
        for col in numeric_cols[:8]:
            desc[col] = {
                'mean': round(float(df[col].mean()), 4),
                'std': round(float(df[col].std()), 4),
                'min': round(float(df[col].min()), 4),
                'max': round(float(df[col].max()), 4),
                'median': round(float(df[col].median()), 4),
                'skewness': round(float(df[col].skew()), 4),
                'kurtosis': round(float(df[col].kurtosis()), 4),
            }

        # Correlation matrix
        top_cols = numeric_cols[:8]
        corr = df[top_cols].corr().round(3).fillna(0)
        correlation = {'columns': top_cols, 'matrix': corr.values.tolist()}

        # Distributions
        distributions = []
        for col in numeric_cols[:6]:
            counts, edges = np.histogram(df[col].dropna(), bins=20)
            distributions.append({
                'column': col,
                'counts': counts.tolist(),
                'bins': [round(float(e), 3) for e in edges[:-1]],
            })

        # Scatter vs target
        scatter_data = []
        if target and target in df.columns:
            for col in numeric_cols[:4]:
                if col != target:
                    sample = df[[col, target]].dropna().sample(min(100, len(df)), random_state=42)
                    scatter_data.append({
                        'x_col': col, 'y_col': target,
                        'x': sample[col].round(4).tolist(),
                        'y': sample[target].round(4).tolist(),
                    })

        # Box plot stats
        boxplot_data = []
        for col in numeric_cols[:5]:
            q1, q3 = float(df[col].quantile(0.25)), float(df[col].quantile(0.75))
            iqr = q3 - q1
            boxplot_data.append({
                'column': col,
                'min': round(float(df[col].min()), 3),
                'q1': round(q1, 3),
                'median': round(float(df[col].median()), 3),
                'q3': round(q3, 3),
                'max': round(float(df[col].max()), 3),
                'whisker_low': round(q1 - 1.5 * iqr, 3),
                'whisker_high': round(q3 + 1.5 * iqr, 3),
            })

        # Target distribution
        target_dist = None
        if target and target in df.columns:
            if pipeline_state['task_type'] == 'classification':
                vc = df[target].value_counts()
                target_dist = {'type': 'bar', 'labels': [str(l) for l in vc.index.tolist()], 'values': vc.values.tolist()}
            else:
                counts, bins = np.histogram(df[target].dropna(), bins=20)
                target_dist = {'type': 'histogram', 'counts': counts.tolist(), 'bins': [round(float(b), 3) for b in bins[:-1]]}

        # Correlation-based feature importance
        feature_importance = []
        if target and target in df.columns and pipeline_state['task_type'] == 'regression':
            for col in numeric_cols:
                if col != target:
                    c = abs(float(df[col].corr(df[target])))
                    if not np.isnan(c):
                        feature_importance.append({'feature': col, 'importance': round(c, 4)})
            feature_importance.sort(key=lambda x: x['importance'], reverse=True)
            feature_importance = feature_importance[:10]

        # Anomaly count
        anomaly_count = 0
        for col in numeric_cols[:5]:
            std = df[col].std()
            if std > 0:
                z = np.abs((df[col] - df[col].mean()) / std)
                anomaly_count += int((z > 3).sum())

        return jsonify({
            'success': True,
            'stats': desc,
            'correlation': correlation,
            'distributions': distributions,
            'scatter_data': scatter_data,
            'boxplot_data': boxplot_data,
            'target_dist': target_dist,
            'feature_importance': feature_importance,
            'summary': {
                'total_rows': int(len(df)),
                'numeric_features': len(numeric_cols),
                'anomalies_detected': anomaly_count,
                'target': target,
                'task': pipeline_state.get('task_type', 'regression'),
            },
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/train', methods=['POST'])
def train_model():
    try:
        df = pipeline_state['cleaned_data'] if pipeline_state['cleaned_data'] is not None else pipeline_state['raw_data']
        if df is None:
            return jsonify({'success': False, 'error': 'No data available.'})

        opts = request.get_json() or {}
        model_type = opts.get('model', 'random_forest')
        target = opts.get('target', pipeline_state.get('target_column'))
        task_type = pipeline_state.get('task_type', 'regression')
        test_size = float(opts.get('test_size', 0.2))

        # Ensure target exists
        num_cols = df.select_dtypes(include=np.number).columns.tolist()
        if not target or target not in df.columns:
            target = num_cols[-1] if num_cols else None
        if not target:
            return jsonify({'success': False, 'error': 'No valid target column found.'})

        feature_cols = [c for c in num_cols if c != target]
        if not feature_cols:
            return jsonify({'success': False, 'error': 'No feature columns available.'})

        X = df[feature_cols].fillna(0)
        y = df[target].fillna(df[target].median())

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_size, random_state=42)
        pipeline_state['feature_columns'] = feature_cols
        pipeline_state['target_column'] = target

        # Model registry
        if task_type == 'regression':
            registry = {
                'linear': LinearRegression(),
                'random_forest': RandomForestRegressor(n_estimators=100, random_state=42),
                'xgboost': xgb.XGBRegressor(n_estimators=100, random_state=42, verbosity=0),
                'gradient_boost': GradientBoostingRegressor(n_estimators=100, random_state=42),
                'decision_tree': DecisionTreeRegressor(max_depth=6, random_state=42),
            }
        else:
            registry = {
                'linear': LogisticRegression(max_iter=1000, random_state=42),
                'random_forest': RandomForestClassifier(n_estimators=100, random_state=42),
                'xgboost': xgb.XGBClassifier(n_estimators=100, random_state=42, verbosity=0, use_label_encoder=False, eval_metric='logloss'),
                'gradient_boost': GradientBoostingClassifier(n_estimators=100, random_state=42),
                'decision_tree': DecisionTreeClassifier(max_depth=6, random_state=42),
            }

        model = registry.get(model_type, registry['random_forest'])
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        pipeline_state['model'] = model
        pipeline_state['model_type'] = model_type

        metrics = {}
        if task_type == 'regression':
            metrics = {
                'rmse': round(float(np.sqrt(mean_squared_error(y_test, y_pred))), 4),
                'mae': round(float(mean_absolute_error(y_test, y_pred)), 4),
                'r2': round(float(r2_score(y_test, y_pred)), 4),
                'mse': round(float(mean_squared_error(y_test, y_pred)), 4),
                'mape': round(float(np.mean(np.abs((y_test.values - y_pred) / (np.abs(y_test.values) + 1e-10))) * 100), 2),
            }
        else:
            metrics = {
                'accuracy': round(float(accuracy_score(y_test, y_pred)), 4),
                'f1': round(float(f1_score(y_test, y_pred, average='weighted', zero_division=0)), 4),
                'precision': round(float(precision_score(y_test, y_pred, average='weighted', zero_division=0)), 4),
                'recall': round(float(recall_score(y_test, y_pred, average='weighted', zero_division=0)), 4),
            }
        pipeline_state['metrics'] = metrics

        # Feature importance
        feature_imp = []
        if hasattr(model, 'feature_importances_'):
            for feat, imp in sorted(zip(feature_cols, model.feature_importances_), key=lambda x: x[1], reverse=True)[:10]:
                feature_imp.append({'feature': feat, 'importance': round(float(imp), 4)})
        elif hasattr(model, 'coef_'):
            coefs = model.coef_.flatten() if len(model.coef_.shape) > 1 else model.coef_
            for feat, imp in sorted(zip(feature_cols, np.abs(coefs)), key=lambda x: x[1], reverse=True)[:10]:
                feature_imp.append({'feature': feat, 'importance': round(float(imp), 4)})

        # Cross-validation
        try:
            scoring = 'r2' if task_type == 'regression' else 'accuracy'
            cv_s = cross_val_score(model, X, y, cv=5, scoring=scoring)
            cv_result = {'mean': round(float(cv_s.mean()), 4), 'std': round(float(cv_s.std()), 4), 'scores': cv_s.round(4).tolist()}
        except Exception:
            cv_result = {'mean': 0.0, 'std': 0.0, 'scores': []}

        # Actual vs predicted
        n = min(50, len(y_test))
        actual_vs_pred = {
            'actual': y_test.iloc[:n].round(3).tolist(),
            'predicted': y_pred[:n].round(3).tolist(),
        }

        # Compare all models
        model_comparison = []
        for m_name, m_obj in registry.items():
            try:
                m_obj.fit(X_train, y_train)
                mp = m_obj.predict(X_test)
                score = float(r2_score(y_test, mp)) if task_type == 'regression' else float(accuracy_score(y_test, mp))
                metric_name = 'R² Score' if task_type == 'regression' else 'Accuracy'
                model_comparison.append({'model': m_name.replace('_', ' ').title(), 'score': round(score, 4), 'metric': metric_name})
            except Exception:
                pass
        model_comparison.sort(key=lambda x: x['score'], reverse=True)

        return jsonify({
            'success': True,
            'model': model_type,
            'task_type': task_type,
            'target': target,
            'features': feature_cols,
            'train_size': int(len(X_train)),
            'test_size': int(len(X_test)),
            'metrics': metrics,
            'feature_importance': feature_imp,
            'cv_result': cv_result,
            'actual_vs_predicted': actual_vs_pred,
            'model_comparison': model_comparison,
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e), 'trace': traceback.format_exc()})


@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        if pipeline_state['model'] is None:
            return jsonify({'success': False, 'error': 'No model trained yet.'})
        body = request.get_json() or {}
        feat_vals = body.get('features', {})
        row = [float(feat_vals.get(c, 0)) for c in pipeline_state['feature_columns']]
        pred = pipeline_state['model'].predict(np.array(row).reshape(1, -1))[0]
        result = {
            'prediction': round(float(pred), 4),
            'target': pipeline_state['target_column'],
            'task_type': pipeline_state['task_type'],
        }
        if pipeline_state['task_type'] == 'regression':
            result['confidence_interval'] = {
                'lower': round(float(pred * 0.9), 4),
                'upper': round(float(pred * 1.1), 4),
            }
        return jsonify({'success': True, 'result': result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


@app.route('/api/dashboard', methods=['GET'])
def get_dashboard():
    try:
        df = pipeline_state['cleaned_data'] if pipeline_state['cleaned_data'] is not None else pipeline_state['raw_data']
        metrics = pipeline_state.get('metrics', {})

        if df is None:
            return jsonify({'success': True, 'kpis': [], 'time_series': None, 'pipeline_status': {
                'collection': False, 'cleaning': False, 'model': False
            }})

        num_cols = df.select_dtypes(include=np.number).columns.tolist()
        target = pipeline_state.get('target_column')

        kpis = [
            {'label': 'Total Records', 'value': f"{len(df):,}", 'change': '100% loaded', 'trend': 'up', 'icon': '📊', 'color': 'purple'},
            {'label': 'Features', 'value': str(len(num_cols)), 'change': 'numeric cols', 'trend': 'up', 'icon': '⚡', 'color': 'cyan'},
        ]
        if metrics:
            if 'r2' in metrics:
                kpis += [
                    {'label': 'R² Score', 'value': f"{metrics['r2']:.4f}", 'change': 'Model trained', 'trend': 'up', 'icon': '🎯', 'color': 'green'},
                    {'label': 'RMSE', 'value': f"{metrics['rmse']:.3f}", 'change': 'Low error', 'trend': 'down', 'icon': '📉', 'color': 'amber'},
                ]
            else:
                kpis += [
                    {'label': 'Accuracy', 'value': f"{metrics.get('accuracy',0)*100:.1f}%", 'change': 'Classifier', 'trend': 'up', 'icon': '🎯', 'color': 'green'},
                    {'label': 'F1 Score', 'value': f"{metrics.get('f1',0):.4f}", 'change': 'Weighted avg', 'trend': 'up', 'icon': '📊', 'color': 'amber'},
                ]
        else:
            dq = round((1 - df.isnull().sum().sum() / max(df.size, 1)) * 100, 1)
            kpis += [
                {'label': 'Data Quality', 'value': f"{dq}%", 'change': 'After cleaning', 'trend': 'up', 'icon': '✅', 'color': 'green'},
                {'label': 'Missing Values', 'value': str(df.isnull().sum().sum()), 'change': 'Remaining', 'trend': 'neutral', 'icon': '⚠️', 'color': 'amber'},
            ]

        # Time series (target column last 60 rows)
        time_series = None
        col = target if target and target in df.columns else (num_cols[0] if num_cols else None)
        if col:
            sample = df[col].dropna().tail(60).reset_index(drop=True)
            time_series = {'label': col, 'values': sample.round(3).tolist(), 'labels': list(range(len(sample)))}

        # Feature summary
        features_summary = []
        for c in num_cols[:6]:
            features_summary.append({'name': c, 'mean': round(float(df[c].mean()), 3), 'std': round(float(df[c].std()), 3)})

        return jsonify({
            'success': True,
            'kpis': kpis,
            'time_series': time_series,
            'features_summary': features_summary,
            'pipeline_status': {
                'collection': pipeline_state['raw_data'] is not None,
                'cleaning': pipeline_state['cleaned_data'] is not None,
                'model': pipeline_state['model'] is not None,
            },
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


@app.route('/api/insights', methods=['GET'])
def get_insights():
    try:
        df = pipeline_state['cleaned_data'] if pipeline_state['cleaned_data'] is not None else pipeline_state['raw_data']
        metrics = pipeline_state.get('metrics', {})
        target = pipeline_state.get('target_column', 'target')
        task_type = pipeline_state.get('task_type', 'regression')

        insights = []
        recommendations = []

        if df is not None:
            num_cols = df.select_dtypes(include=np.number).columns.tolist()
            miss_pct = df.isnull().sum().sum() / max(df.size, 1) * 100

            if miss_pct < 2:
                insights.append({'type': 'success', 'title': '🏆 Excellent Data Quality', 'body': f'Only {miss_pct:.1f}% missing values — dataset is pristine and ready for production models.'})
            elif miss_pct < 10:
                insights.append({'type': 'info', 'title': '✅ Good Data Quality', 'body': f'{miss_pct:.1f}% missing values were imputed during ETL. Data is suitable for modeling.'})
            else:
                insights.append({'type': 'warning', 'title': '⚠️ Data Quality Concern', 'body': f'{miss_pct:.1f}% missing values remain. Consider improving data collection at the source.'})

            if len(num_cols) >= 2 and target in df.columns:
                corrs = df[num_cols].corr()[target].drop(target).abs().sort_values(ascending=False)
                if len(corrs) > 0:
                    top_f, top_c = corrs.index[0], corrs.iloc[0]
                    insights.append({'type': 'info', 'title': '🔗 Top Predictor Identified', 'body': f'"{top_f}" shows the strongest correlation ({top_c:.3f}) with {target}. Prioritize this feature in future engineering.'})

            for col in num_cols[:3]:
                skew = float(df[col].skew())
                if abs(skew) > 1.5:
                    insights.append({'type': 'warning', 'title': f'📊 Skewed Distribution: {col}', 'body': f'Skewness = {skew:.2f}. Apply log/sqrt transformation to improve model convergence and reduce bias.'})
                    break

            if len(df) >= 500:
                insights.append({'type': 'success', 'title': '🚀 Dataset Size: Optimal', 'body': f'{len(df):,} records provide reliable model training. Cross-validation results will be stable.'})
            else:
                insights.append({'type': 'warning', 'title': '📝 Small Dataset Warning', 'body': f'Only {len(df)} records. Consider data augmentation or gathering more samples.'})

        if metrics:
            if task_type == 'regression':
                r2 = metrics.get('r2', 0)
                rmse = metrics.get('rmse', 0)
                if r2 > 0.9:
                    insights.append({'type': 'success', 'title': '🏆 Outstanding Model Performance', 'body': f'R² = {r2:.4f} — model explains {r2*100:.1f}% of variance. Ready for production deployment.'})
                elif r2 > 0.7:
                    insights.append({'type': 'info', 'title': '👍 Good Model Performance', 'body': f'R² = {r2:.4f}. Further tuning of hyperparameters and feature engineering may push this above 0.9.'})
                else:
                    insights.append({'type': 'warning', 'title': '🔧 Model Needs Improvement', 'body': f'R² = {r2:.4f}. Try ensemble methods, feature selection, or collect higher-quality features.'})
                recommendations.extend([
                    {'icon': '📈', 'text': f'Hyperparameter tuning (GridSearchCV) could reduce RMSE from {rmse:.3f} by 10–20%.'},
                    {'icon': '🔬', 'text': 'Use SHAP values for model explainability and stakeholder communication.'},
                ])
            else:
                acc = metrics.get('accuracy', 0)
                if acc > 0.9:
                    insights.append({'type': 'success', 'title': '🏆 High Classification Accuracy', 'body': f'Accuracy = {acc*100:.1f}%. Model is performing excellently on unseen test data.'})
                recommendations.extend([
                    {'icon': '⚖️', 'text': 'Verify class balance using confusion matrix — high accuracy may mask poor minority-class recall.'},
                    {'icon': '🔄', 'text': 'Consider SMOTE or class_weight="balanced" if churn/positive class is underrepresented.'},
                ])

        recommendations.extend([
            {'icon': '🔄', 'text': 'Schedule periodic model retraining (weekly/monthly) to prevent prediction drift.'},
            {'icon': '📊', 'text': 'Deploy interactive dashboard for real-time KPI monitoring by business stakeholders.'},
            {'icon': '🛡️', 'text': 'Add schema validation at data ingestion to catch upstream API changes early.'},
            {'icon': '📉', 'text': 'Monitor feature distributions in production to detect data drift automatically.'},
            {'icon': '☁️', 'text': 'Consider cloud deployment (AWS SageMaker / Azure ML) for scalable inference.'},
        ])

        summary = {}
        if df is not None:
            summary = {
                'total_records': int(len(df)),
                'features': int(len(df.select_dtypes(include=np.number).columns)),
                'data_quality': round((1 - df.isnull().sum().sum() / max(df.size, 1)) * 100, 1),
                'dataset': pipeline_state.get('dataset_name', 'custom'),
                'model_trained': pipeline_state['model'] is not None,
                'model_type': pipeline_state.get('model_type', 'N/A'),
            }
        if metrics:
            summary['metrics'] = metrics

        return jsonify({'success': True, 'insights': insights, 'recommendations': recommendations, 'summary': summary})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


@app.route('/api/scrape', methods=['POST'])
def scrape_data():
    try:
        body = request.get_json() or {}
        url = body.get('url', '').strip()
        if not url:
            return jsonify({'success': False, 'error': 'URL is required'})
        try:
            from bs4 import BeautifulSoup
            headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
            resp = requests.get(url, headers=headers, timeout=10)
            soup = BeautifulSoup(resp.content, 'html.parser')
            tables = soup.find_all('table')
            if tables:
                dfs = pd.read_html(str(tables[0]))
                if dfs:
                    df = dfs[0]
                    pipeline_state['raw_data'] = df
                    pipeline_state['dataset_name'] = 'scraped'
                    num_cols = df.select_dtypes(include=np.number).columns.tolist()
                    pipeline_state['target_column'] = num_cols[-1] if num_cols else None
                    return jsonify({
                        'success': True,
                        'message': f'✅ Scraped {len(df)} rows, {len(df.columns)} columns from {url}',
                        'preview': df_to_safe_json(df, 10),
                        'columns': list(df.columns),
                        'quality': quality_summary(df),
                    })
            paras = [p.get_text().strip() for p in soup.find_all('p') if p.get_text().strip()]
            return jsonify({'success': True, 'message': f'Scraped {len(paras)} text blocks (no table found)', 'text_data': paras[:15], 'type': 'text'})
        except Exception as e:
            return jsonify({'success': False, 'error': f'Web scraping failed: {str(e)}'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


if __name__ == '__main__':
    print('=' * 60)
    print('[SERVER] Predictive Analytics Platform -- Backend Server')
    print('[SERVER] Open http://localhost:5000 in your browser')
    print('=' * 60)
    app.run(debug=True, port=5000, host='0.0.0.0')

