function SizeChart() {
  return (
    <div className="size-chart-page">
      <h1>📏 Size Chart</h1>

      <table>
        <thead>
          <tr>
            <th>Size</th>
            <th>Chest (inches)</th>
            <th>Waist (inches)</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>S</td>
            <td>36-38</td>
            <td>28-30</td>
          </tr>

          <tr>
            <td>M</td>
            <td>38-40</td>
            <td>30-32</td>
          </tr>

          <tr>
            <td>L</td>
            <td>40-42</td>
            <td>32-34</td>
          </tr>

          <tr>
            <td>XL</td>
            <td>42-44</td>
            <td>34-36</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default SizeChart;
