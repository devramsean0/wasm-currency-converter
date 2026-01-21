use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn convert(value: f64, rate: f64) -> f64 {
    return value * rate;
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = convert(2.0, 2.0);
        assert_eq!(result, 2.0);
    }
}
