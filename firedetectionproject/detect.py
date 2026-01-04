import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

model = load_model("Fire-Detection-Model.h5")

def predict_fire(img_path):
    img = image.load_img(img_path, target_size=(64, 64))
    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0)
    result = model.predict(x)
    return 'FIRE' if result[0][0] > 0.5 else 'NO FIRE'
