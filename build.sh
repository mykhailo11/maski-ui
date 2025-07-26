npm run build

for dir in $(basename ../server/src/main/resources/build/*/)
do
    rm -r ../server/src/main/resources/static/${dir}
    cp -r ../server/src/main/resources/build/${dir} ../server/src/main/resources/static/${dir}  
done

rm ../server/src/main/resources/templates/index.html
cp ../server/src/main/resources/build/index.html ../server/src/main/resources/templates/index.html