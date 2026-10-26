// Confronto con Q#: una funzione su interi.
#include <cstdint>
#include <iostream>
using I = std::int64_t;
I Quadrato(I n) {
    return n * n;
}
int main() {
    std::cout << Quadrato(4);
}
