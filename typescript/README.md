# Advent Of Code 2026

My attempt at the advent of code event and saving it here for archival purposes.

### Disclaimer
These are all quick first pass attempts and haven't been refactored to be the most optimized solutions. I'm adding this after day 1, and I already see places that can be refactored.

## Using create-day.sh
`create-day.sh` is a little utility to easily scaffold out each day's exercise. It has a template for `main.ts` that puts all the lines from `data.txt` into a `lines` variable.
You fill in your algorythm to complete the day's exericse and fill in the `result` variable.

#### Usage
```bash
./create-day <day number>
```
#### Example
```bash
./create-day 1
```
### Creating Part 2
Since part 2 is usually an extension of part 1, copy the part 1 folder and name it part 2. Nothing special here.

## Scripts
```bash
bun run dev
```
Compiles and runs your code with a watcher
```bash
bun run start
```
Compiles and runs your code then exits.